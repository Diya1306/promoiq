package org.example.backend.coupon.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.example.backend.coupon.dto.RedeemRequest;
import org.example.backend.coupon.dto.RedeemResponse;
import org.example.backend.coupon.service.CouponService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/redemptions")
@RequiredArgsConstructor
public class RedemptionController {

    private final CouponService couponService;

    @PostMapping
    public RedeemResponse redeem(@Valid @RequestBody RedeemRequest request) {
        return couponService.redeem(request);
    }
}