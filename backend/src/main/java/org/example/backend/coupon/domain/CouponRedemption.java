package org.example.backend.coupon.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.example.backend.offer.domain.OfferRuleVersion;

import java.time.Instant;

@Entity
@Table(name = "coupon_redemption")
@Getter
@Setter
@NoArgsConstructor
public class CouponRedemption {

    public enum Status { RESERVED, CONFIRMED, RELEASED, EXPIRED }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "coupon_id", nullable = false)
    private Coupon coupon;

    // which rule version was used for this redemption
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "offer_version_id", nullable = false)
    private OfferRuleVersion offerVersion;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "order_ref", nullable = false, unique = true, length = 100)
    private String orderRef;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status;

    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;

    @Column(name = "confirmed_at")
    private Instant confirmedAt;

    @Column(name = "released_at")
    private Instant releasedAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }
}