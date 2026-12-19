package org.example.backend.coupon.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RedeemRequest(

        @NotBlank(message = "Coupon code is required")
        @Size(max = 64)
        String code,

        @NotNull(message = "User id is required")
        Long userId,

        // unique key per order; repeating the same value is safe
        @NotBlank(message = "Order reference is required")
        @Size(max = 100)
        String orderRef
) {}