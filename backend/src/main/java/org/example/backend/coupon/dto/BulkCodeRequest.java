package org.example.backend.coupon.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record BulkCodeRequest(

        @NotNull(message = "Count is required")
        @Min(value = 1, message = "Count must be at least 1")
        @Max(value = 10000, message = "Count must be at most 10000")
        Integer count,

        @Size(max = 10, message = "Prefix can be at most 10 characters")
        @Pattern(regexp = "[A-Za-z0-9]*", message = "Prefix may contain only letters and digits")
        String prefix,

        // length of the random part; default 8
        @Min(value = 4, message = "Length must be at least 4")
        @Max(value = 32, message = "Length must be at most 32")
        Integer length,

        @Min(value = 1, message = "Total limit must be at least 1")
        Integer totalLimit,

        @Min(value = 1, message = "Per-user limit must be at least 1")
        Integer perUserLimit
) {}