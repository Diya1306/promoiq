package org.example.backend.offer.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.example.backend.offer.domain.BenefitType;
import org.example.backend.offer.domain.OfferStatus;
import org.example.backend.offer.dto.CreateOfferRequest;
import org.example.backend.offer.dto.OfferResponse;
import org.example.backend.offer.dto.OfferSummary;
import org.example.backend.offer.service.OfferService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

@RestController
@RequestMapping("/api/offers")
@RequiredArgsConstructor
public class OfferController {

    private final OfferService offerService;

    public record StatusRequest(@NotNull(message = "Status is required") OfferStatus status) {}

    @PostMapping
    public ResponseEntity<OfferResponse> create(@Valid @RequestBody CreateOfferRequest request) {
        OfferResponse created = offerService.create(request);
        return ResponseEntity.created(URI.create("/api/offers/" + created.id())).body(created);
    }

    @GetMapping("/{id}")
    public OfferResponse get(@PathVariable Long id) {
        return offerService.get(id);
    }

    @PutMapping("/{id}")
    public OfferResponse update(@PathVariable Long id, @Valid @RequestBody CreateOfferRequest request) {
        return offerService.update(id, request);
    }

    @PatchMapping("/{id}/status")
    public OfferResponse changeStatus(@PathVariable Long id, @Valid @RequestBody StatusRequest request) {
        return offerService.changeStatus(id, request.status());
    }

    @GetMapping
    public Page<OfferSummary> list(@RequestParam(required = false) OfferStatus status,
                                   @RequestParam(required = false) BenefitType type,
                                   @RequestParam(required = false) String search,
                                   @PageableDefault(size = 20, sort = "id") Pageable pageable) {
        return offerService.list(status, type, search, pageable);
    }
}