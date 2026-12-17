package org.example.backend.coupon.repository;

import org.example.backend.coupon.domain.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface CouponRepository extends JpaRepository<Coupon, Long> {

    Optional<Coupon> findByCodeIgnoreCase(String code);

    boolean existsByCodeIgnoreCase(String code);

    List<Coupon> findByOfferId(Long offerId);

    long countByOfferId(Long offerId);

    @Query("select c.code from Coupon c where c.code in :codes")
    List<String> findExistingCodes(@Param("codes") Collection<String> codes);

    @Modifying
    @Query("""
            update Coupon c
               set c.usedCount = c.usedCount + 1
             where c.id = :id
               and c.active = true
               and (c.totalLimit is null or c.usedCount + c.reservedCount < c.totalLimit)
            """)
    int tryIncrementUsed(@Param("id") Long id);
}