package org.example.backend.coupon.service;

import lombok.RequiredArgsConstructor;
import org.example.backend.common.BusinessRuleException;
import org.example.backend.common.NotFoundException;
import org.example.backend.coupon.domain.Coupon;
import org.example.backend.coupon.domain.CouponRedemption;
import org.example.backend.coupon.dto.BulkCodeRequest;
import org.example.backend.coupon.dto.RedeemRequest;
import org.example.backend.coupon.dto.RedeemResponse;
import org.example.backend.coupon.repository.CouponRedemptionRepository;
import org.example.backend.coupon.repository.CouponRepository;
import org.example.backend.offer.domain.Offer;
import org.example.backend.offer.domain.OfferRuleVersion;
import org.example.backend.offer.domain.OfferStatus;
import org.example.backend.offer.repository.OfferRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.*;

@Service
@RequiredArgsConstructor
public class CouponService {

    private static final String ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final SecureRandom RANDOM = new SecureRandom();

    private final CouponRepository couponRepository;
    private final CouponRedemptionRepository redemptionRepository;
    private final OfferRepository offerRepository;

    // ---------- bulk codes ----------

    @Transactional
    public List<String> generateBulk(Long offerId, BulkCodeRequest req) {
        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> NotFoundException.of("Offer", offerId));

        int count = req.count();
        int length = req.length() == null ? 8 : req.length();
        String prefix = req.prefix() == null ? "" : req.prefix().trim().toUpperCase();

        Set<String> accepted = new LinkedHashSet<>();
        for (int round = 0; round < 5 && accepted.size() < count; round++) {
            int need = count - accepted.size();
            Set<String> candidates = new LinkedHashSet<>();
            int tries = 0;
            while (candidates.size() < need && tries++ < need * 20) {
                String code = prefix + randomPart(length);
                if (!accepted.contains(code)) candidates.add(code);
            }
            if (!candidates.isEmpty()) {
                candidates.removeAll(new HashSet<>(couponRepository.findExistingCodes(candidates)));
                accepted.addAll(candidates);
            }
        }

        if (accepted.size() < count) {
            throw new BusinessRuleException("Could not generate enough unique codes. Try a longer code length.");
        }

        List<Coupon> coupons = new ArrayList<>(count);
        for (String code : accepted) {
            Coupon c = new Coupon();
            c.setOffer(offer);
            c.setCode(code);
            c.setTotalLimit(req.totalLimit());
            c.setPerUserLimit(req.perUserLimit());
            coupons.add(c);
        }
        couponRepository.saveAll(coupons);

        offer.setCouponRequired(true);
        offerRepository.save(offer);

        return new ArrayList<>(accepted);
    }

    @Transactional(readOnly = true)
    public List<String> listCodes(Long offerId) {
        if (!offerRepository.existsById(offerId)) {
            throw NotFoundException.of("Offer", offerId);
        }
        return couponRepository.findByOfferId(offerId).stream().map(Coupon::getCode).toList();
    }

    public String toCsv(List<String> codes) {
        StringBuilder sb = new StringBuilder("code\n");
        codes.forEach(c -> sb.append(c).append('\n'));
        return sb.toString();
    }

    // ---------- redeem ----------

    @Transactional
    public RedeemResponse redeem(RedeemRequest req) {
        String code = req.code().trim().toUpperCase();

        // repeated request with the same order reference returns the same result
        Optional<CouponRedemption> prior = redemptionRepository.findByOrderRef(req.orderRef());
        if (prior.isPresent()) {
            CouponRedemption r = prior.get();
            if (!r.getCoupon().getCode().equalsIgnoreCase(code) || !r.getUserId().equals(req.userId())) {
                throw reject("ORDER_REF_REUSED", "This order reference was already used for a different redemption");
            }
            return toResponse(r);
        }

        Coupon coupon = couponRepository.findByCodeIgnoreCase(code)
                .orElseThrow(() -> reject("NOT_APPLICABLE", "Coupon code not found"));
        Offer offer = coupon.getOffer();
        OfferRuleVersion version = offer.getCurrentVersion();
        Instant now = Instant.now();

        if (!coupon.isActive() || offer.getStatus() != OfferStatus.ACTIVE || version == null) {
            throw reject("NOT_APPLICABLE", "This coupon is not active");
        }
        if (offer.getValidFrom() != null && now.isBefore(offer.getValidFrom())) {
            throw reject("NOT_APPLICABLE", "This coupon is not valid yet");
        }
        if (offer.getValidTo() != null && now.isAfter(offer.getValidTo())) {
            throw reject("EXPIRED", "This coupon has expired");
        }
        if (coupon.getPerUserLimit() != null
                && redemptionRepository.countUserUses(coupon.getId(), req.userId()) >= coupon.getPerUserLimit()) {
            throw reject("ALREADY_USED", "You have already used this coupon");
        }

        // atomic: increases the counter only if the limit is not reached
        if (couponRepository.tryIncrementUsed(coupon.getId()) == 0) {
            throw reject("LIMIT_REACHED", "This coupon has reached its usage limit");
        }

        CouponRedemption r = new CouponRedemption();
        r.setCoupon(coupon);
        r.setOfferVersion(version);
        r.setUserId(req.userId());
        r.setOrderRef(req.orderRef());
        r.setStatus(CouponRedemption.Status.CONFIRMED);
        r.setExpiresAt(now);
        r.setConfirmedAt(now);
        return toResponse(redemptionRepository.save(r));
    }

    private RedeemResponse toResponse(CouponRedemption r) {
        Offer offer = r.getCoupon().getOffer();
        return new RedeemResponse(
                r.getId(), r.getCoupon().getCode(), offer.getId(), offer.getName(),
                r.getOfferVersion().getVersionNo(), r.getUserId(), r.getOrderRef(),
                r.getStatus().name(), r.getConfirmedAt());
    }

    private BusinessRuleException reject(String reason, String message) {
        return new BusinessRuleException(message, Map.of("reason", reason));
    }

    private String randomPart(int length) {
        StringBuilder sb = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            sb.append(ALPHABET.charAt(RANDOM.nextInt(ALPHABET.length())));
        }
        return sb.toString();
    }
}