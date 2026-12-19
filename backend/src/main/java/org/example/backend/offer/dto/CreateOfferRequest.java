package org.example.backend.offer.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.example.backend.offer.domain.OfferStatus;
import org.example.backend.offer.domain.StackingMode;

import java.time.OffsetDateTime;
import java.util.List;

public record CreateOfferRequest(

        @NotBlank(message = "Offer name is required")
        @Size(max = 255)
        String name,

        @Size(max = 500)
        String description,

        // DRAFT or ACTIVE; defaults to DRAFT in the service when null
        OfferStatus status,

        @Min(value = 1, message = "Priority must be 1 or more")
        Integer priority,

        StackingMode stackingMode,

        Long groupId,

        OffsetDateTime validFrom,

        OffsetDateTime validTo,

        @NotNull(message = "Benefit is required")
        @Valid
        BenefitDto benefit,

        @Valid
        List<ConditionDto> conditions,

        @Valid
        CouponSettings coupon
) {

    public record CouponSettings(
            boolean required,

            @Size(max = 64)
            String code,

            @Min(value = 1, message = "Total limit must be at least 1")
            Integer totalLimit,

            @Min(value = 1, message = "Per-user limit must be at least 1")
            Integer perUserLimit
    ) {}
}