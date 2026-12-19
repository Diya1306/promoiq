package org.example.backend.offer.validation;

import lombok.RequiredArgsConstructor;
import org.example.backend.common.BusinessRuleException;
import org.example.backend.coupon.repository.CouponRepository;
import org.example.backend.offer.domain.OfferStatus;
import org.example.backend.offer.domain.StackingMode;
import org.example.backend.offer.dto.BenefitDto;
import org.example.backend.offer.dto.ConditionDto;
import org.example.backend.offer.dto.CreateOfferRequest;
import org.example.backend.offer.repository.OfferGroupRepository;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Component
@RequiredArgsConstructor
public class OfferValidator {

    private static final Set<String> USER_TYPES = Set.of("NEW", "RETURNING", "ALL");

    private final CouponRepository couponRepository;
    private final OfferGroupRepository groupRepository;

    public void validate(CreateOfferRequest r, Long offerId) {
        Map<String, String> e = new LinkedHashMap<>();

        validateBenefit(r.benefit(), e);
        validateDates(r, e);
        validateGroup(r, e);
        validateConditions(r.conditions(), e);
        validateCoupon(r, offerId, e);

        if (!e.isEmpty()) {
            throw new BusinessRuleException("Offer validation failed", e);
        }
    }

    private void validateBenefit(BenefitDto b, Map<String, String> e) {
        if (b == null || b.type() == null) return;
        switch (b.type()) {
            case PERCENTAGE -> {
                if (b.value() == null
                        || b.value().compareTo(BigDecimal.ONE) < 0
                        || b.value().compareTo(BigDecimal.valueOf(100)) > 0) {
                    e.put("benefit.value", "Percent must be between 1 and 100");
                }
                if (b.maxCap() != null && b.maxCap().signum() <= 0) {
                    e.put("benefit.maxCap", "Max cap must be greater than 0");
                }
            }
            case FIXED -> {
                if (b.value() == null || b.value().signum() <= 0) {
                    e.put("benefit.value", "Fixed amount must be greater than 0");
                }
            }
            case BUY_X_GET_Y -> {
                if (b.buyQuantity() == null || b.buyQuantity() < 1
                        || b.getQuantity() == null || b.getQuantity() < 1) {
                    e.put("benefit.buyQuantity", "Buy X get Y needs both quantities");
                }
                if (b.getDiscountPercent() != null
                        && (b.getDiscountPercent().signum() <= 0
                        || b.getDiscountPercent().compareTo(BigDecimal.valueOf(100)) > 0)) {
                    e.put("benefit.getDiscountPercent", "Get-item discount must be between 1 and 100");
                }
            }
            case FREE_SHIPPING -> { }
        }
    }

    private void validateDates(CreateOfferRequest r, Map<String, String> e) {
        if (r.validFrom() != null && r.validTo() != null && !r.validTo().isAfter(r.validFrom())) {
            e.put("validTo", "The end date must be after the start date");
        }
    }

    private void validateGroup(CreateOfferRequest r, Map<String, String> e) {
        if (r.stackingMode() == StackingMode.GROUP && r.groupId() == null) {
            e.put("groupId", "A group offer needs a group");
        }
        if (r.groupId() != null && !groupRepository.existsById(r.groupId())) {
            e.put("groupId", "Group not found");
        }
    }

    private void validateConditions(List<ConditionDto> list, Map<String, String> e) {
        if (list == null) return;
        for (int i = 0; i < list.size(); i++) {
            ConditionDto c = list.get(i);
            String key = "conditions[" + i + "]";
            switch (c.type()) {
                case "MIN_CART_VALUE" -> {
                    if (c.amount() == null || c.amount().signum() <= 0) {
                        e.put(key + ".amount", "Minimum cart value must be greater than 0");
                    }
                }
                case "CATEGORY" -> {
                    if (c.categoryIds() == null || c.categoryIds().isEmpty()) {
                        e.put(key + ".categoryIds", "Select at least one category");
                    }
                }
                case "USER_TYPE" -> {
                    if (c.userType() == null || !USER_TYPES.contains(c.userType().toUpperCase())) {
                        e.put(key + ".userType", "User type must be NEW, RETURNING or ALL");
                    }
                }
                case "DATE_RANGE" -> {
                    if (c.start() == null && c.end() == null) {
                        e.put(key, "Date range needs a start or an end");
                    } else if (c.start() != null && c.end() != null && !c.end().isAfter(c.start())) {
                        e.put(key + ".end", "The end date must be after the start date");
                    }
                }
                default -> e.put(key + ".type", "Unknown condition type");
            }
        }
    }

    private void validateCoupon(CreateOfferRequest r, Long offerId, Map<String, String> e) {
        var cs = r.coupon();
        if (cs == null || !cs.required()) return;

        boolean hasCodeText = cs.code() != null && !cs.code().isBlank();

        if (hasCodeText) {
            if (!cs.code().trim().matches("[A-Za-z0-9_-]+")) {
                e.put("coupon.code", "Code may contain only letters, digits, - and _");
            } else {
                couponRepository.findByCodeIgnoreCase(cs.code().trim()).ifPresent(existing -> {
                    if (offerId == null || !existing.getOffer().getId().equals(offerId)) {
                        e.put("coupon.code", "The code already exists");
                    }
                });
            }
        }

        boolean hasExisting = offerId != null && couponRepository.countByOfferId(offerId) > 0;
        if (r.status() == OfferStatus.ACTIVE && !hasCodeText && !hasExisting) {
            e.put("coupon.code", "A required-code offer needs at least one code");
        }
    }
}