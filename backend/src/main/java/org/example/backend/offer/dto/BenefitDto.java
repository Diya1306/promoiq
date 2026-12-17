package org.example.backend.offer.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.NotNull;
import org.example.backend.offer.domain.BenefitType;

import java.math.BigDecimal;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record BenefitDto(

        @NotNull(message = "Benefit type is required")
        BenefitType type,

        // PERCENTAGE: percent (1-100)   FIXED: amount in rupees
        BigDecimal value,

        // PERCENTAGE only: optional maximum discount
        BigDecimal maxCap,

        // BUY_X_GET_Y
        Integer buyQuantity,
        Integer getQuantity,
        // 100 = free; defaults to 100 when null
        BigDecimal getDiscountPercent,

        // BUY_X_GET_Y: categories the offer applies to
        List<Long> categoryIds
) {}