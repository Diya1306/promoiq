package org.example.backend.offer.service;

import lombok.RequiredArgsConstructor;
import org.example.backend.common.BusinessRuleException;
import org.example.backend.common.NotFoundException;
import org.example.backend.coupon.domain.Coupon;
import org.example.backend.coupon.repository.CouponRepository;
import org.example.backend.offer.domain.*;
import org.example.backend.offer.dto.CreateOfferRequest;
import org.example.backend.offer.dto.OfferResponse;
import org.example.backend.offer.dto.OfferSummary;
import org.example.backend.offer.repository.OfferGroupRepository;
import org.example.backend.offer.repository.OfferRepository;
import org.example.backend.offer.repository.OfferRuleVersionRepository;
import org.example.backend.offer.validation.OfferValidator;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.example.backend.offer.mapper.OfferMapper;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OfferService {

    private final OfferRepository offerRepository;
    private final OfferRuleVersionRepository versionRepository;
    private final OfferGroupRepository groupRepository;
    private final CouponRepository couponRepository;
    private final OfferValidator validator;
    private final OfferMapper mapper;

    @Transactional
    public OfferResponse create(CreateOfferRequest req) {
        validator.validate(req, null);

        Offer offer = new Offer();
        applyFields(offer, req);
        offer = offerRepository.save(offer);

        saveNewVersion(offer, req, 1);
        applyCoupon(offer, req.coupon());
        return toResponse(offer);
    }

    @Transactional
    public OfferResponse update(Long id, CreateOfferRequest req) {
        Offer offer = find(id);
        validator.validate(req, id);

        applyFields(offer, req);
        int next = versionRepository.findTopByOfferIdOrderByVersionNoDesc(id)
                .map(v -> v.getVersionNo() + 1).orElse(1);
        saveNewVersion(offer, req, next);
        applyCoupon(offer, req.coupon());
        return toResponse(offer);
    }

    @Transactional(readOnly = true)
    public OfferResponse get(Long id) {
        return toResponse(find(id));
    }

    @Transactional(readOnly = true)
    public Page<OfferSummary> list(OfferStatus status, BenefitType type, String search, Pageable pageable) {
        String text = search == null ? "" : search.trim();
        return offerRepository.search(status, type, text, pageable)
                .map(o -> mapper.toSummary(o, couponRepository.findByOfferId(o.getId())));
    }

    @Transactional
    public OfferResponse changeStatus(Long id, OfferStatus status) {
        Offer offer = find(id);
        if (status == OfferStatus.ACTIVE && offer.getCurrentVersion() == null) {
            throw new BusinessRuleException("An active offer needs at least one valid benefit");
        }
        offer.setStatus(status);
        return toResponse(offerRepository.save(offer));
    }

    private Offer find(Long id) {
        return offerRepository.findById(id).orElseThrow(() -> NotFoundException.of("Offer", id));
    }

    private void applyFields(Offer o, CreateOfferRequest r) {
        o.setName(r.name().trim());
        o.setDescription(r.description());
        o.setStatus(r.status() == null ? OfferStatus.DRAFT : r.status());
        o.setPriority(r.priority() == null ? 100 : r.priority());
        o.setStackingMode(r.stackingMode() == null ? StackingMode.STACKABLE : r.stackingMode());
        o.setGroup(r.groupId() == null ? null
                : groupRepository.findById(r.groupId())
                .orElseThrow(() -> NotFoundException.of("Offer group", r.groupId())));
        o.setBenefitType(r.benefit().type());
        o.setValidFrom(mapper.toInstant(r.validFrom()));
        o.setValidTo(mapper.toInstant(r.validTo()));
    }

    private void saveNewVersion(Offer offer, CreateOfferRequest r, int versionNo) {
        OfferRuleVersion v = new OfferRuleVersion();
        v.setOffer(offer);
        v.setVersionNo(versionNo);
        v.setRuleJson(mapper.toRuleJson(r.conditions()));
        v.setBenefitJson(mapper.toBenefitJson(r.benefit()));
        v.setCreatedBy("system");
        v = versionRepository.save(v);

        offer.setCurrentVersion(v);
        offerRepository.save(offer);
    }

    private void applyCoupon(Offer offer, CreateOfferRequest.CouponSettings cs) {
        offer.setCouponRequired(cs != null && cs.required());
        if (cs == null) return;

        List<Coupon> existing = couponRepository.findByOfferId(offer.getId());
        for (Coupon c : existing) {
            c.setTotalLimit(cs.totalLimit());
            c.setPerUserLimit(cs.perUserLimit());
        }

        boolean hasText = cs.code() != null && !cs.code().isBlank();
        if (cs.required() && hasText) {
            String code = cs.code().trim().toUpperCase();
            boolean already = existing.stream().anyMatch(c -> c.getCode().equalsIgnoreCase(code));
            if (!already) {
                Coupon c = new Coupon();
                c.setOffer(offer);
                c.setCode(code);
                c.setTotalLimit(cs.totalLimit());
                c.setPerUserLimit(cs.perUserLimit());
                couponRepository.save(c);
            }
        }
    }

    private OfferResponse toResponse(Offer offer) {
        return mapper.toResponse(offer, couponRepository.findByOfferId(offer.getId()));
    }
}