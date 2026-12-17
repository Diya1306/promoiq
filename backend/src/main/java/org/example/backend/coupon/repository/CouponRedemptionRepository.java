package org.example.backend.coupon.repository;

import org.example.backend.coupon.domain.CouponRedemption;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface CouponRedemptionRepository extends JpaRepository<CouponRedemption, Long> {

    Optional<CouponRedemption> findByOrderRef(String orderRef);

    @Query("""
            select count(r) from CouponRedemption r
            where r.coupon.id = :couponId
              and r.userId = :userId
              and r.status in :statuses
            """)
    long countUserUses(@Param("couponId") Long couponId,
                       @Param("userId") Long userId);

    // for the scheduled cleanup job later
    List<CouponRedemption> findByStatusAndExpiresAtBefore(CouponRedemption.Status status, Instant time);
}