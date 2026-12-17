package org.example.backend.offer.dto;

import org.example.backend.offer.domain.BenefitType;
import org.example.backend.offer.domain.OfferStatus;

import java.time.Instant;

public record OfferSummary(
        Long id,
        String name,
        BenefitType benefitType,
        OfferStatus status,
        int priority,
        String couponLabel,   // "Auto", the code, or "N codes"
        int usedCount,
        Integer totalLimit,   // null = unlimited
        Instant validTo
) {}