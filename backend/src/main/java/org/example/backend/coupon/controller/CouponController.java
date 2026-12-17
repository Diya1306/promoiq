package org.example.backend.coupon.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.example.backend.coupon.dto.BulkCodeRequest;
import org.example.backend.coupon.service.CouponService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/offers/{offerId}/codes")
@RequiredArgsConstructor
public class CouponController {

    private final CouponService couponService;

    @PostMapping("/bulk")
    @ResponseStatus(HttpStatus.CREATED)
    public List<String> bulk(@PathVariable Long offerId, @Valid @RequestBody BulkCodeRequest request) {
        return couponService.generateBulk(offerId, request);
    }

    @GetMapping
    public List<String> list(@PathVariable Long offerId) {
        return couponService.listCodes(offerId);
    }

    @GetMapping("/export")
    public ResponseEntity<String> export(@PathVariable Long offerId) {
        String csv = couponService.toCsv(couponService.listCodes(offerId));
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"offer-" + offerId + "-codes.csv\"")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv);
    }
}