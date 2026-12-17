package org.example.backend.coupon.dto;

import java.time.Instant;

public record RedeemResponse(
        Long redemptionId,
        String code,
        Long offerId,
        String offerName,
        Integer offerVersionNo,
        Long userId,
        String orderRef,
        String status,
        Instant confirmedAt
) {}