package org.example.backend.offer.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ConditionDto(

        @NotBlank(message = "Condition type is required")
        @Pattern(regexp = "MIN_CART_VALUE|CATEGORY|USER_TYPE|DATE_RANGE",
                message = "Unknown condition type")
        String type,

        // MIN_CART_VALUE
        BigDecimal amount,

        // CATEGORY (category table ids)
        List<Long> categoryIds,

        // USER_TYPE: NEW, RETURNING or ALL
        String userType,

        // DATE_RANGE
        OffsetDateTime start,
        OffsetDateTime end
) {}