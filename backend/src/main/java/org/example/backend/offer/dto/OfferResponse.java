package org.example.backend.offer.dto;

import org.example.backend.offer.domain.BenefitType;
import org.example.backend.offer.domain.OfferStatus;
import org.example.backend.offer.domain.StackingMode;

import java.time.Instant;
import java.util.List;

public record OfferResponse(
        Long id,
        String name,
        String description,
        OfferStatus status,
        int priority,
        StackingMode stackingMode,
        Long groupId,
        BenefitType benefitType,
        Integer currentVersionNo,
        Instant validFrom,
        Instant validTo,
        BenefitDto benefit,
        List<ConditionDto> conditions,
        CouponInfo coupon,
        long rowVersion
) {

    public record CouponInfo(
            boolean required,
            long codeCount,
            Integer totalLimit,
            Integer perUserLimit,
            int usedCount
    ) {}
}