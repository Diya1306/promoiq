package org.example.backend.offer.repository;

import org.example.backend.offer.domain.BenefitType;
import org.example.backend.offer.domain.Offer;
import org.example.backend.offer.domain.OfferStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;

public interface OfferRepository extends JpaRepository<Offer, Long> {

    boolean existsByNameIgnoreCase(String name);

    @Query("""
            select o from Offer o
            where (:status is null or o.status = :status)
              and (:type is null or o.benefitType = :type)
              and lower(o.name) like lower(concat('%', :search, '%'))
            """)
    Page<Offer> search(@Param("status") OfferStatus status,
                       @Param("type") BenefitType type,
                       @Param("search") String search,
                       Pageable pageable);

    @Query("""
            select o from Offer o
            where o.status = org.example.backend.offer.domain.OfferStatus.ACTIVE
              and (o.validFrom is null or o.validFrom <= :now)
              and (o.validTo is null or o.validTo >= :now)
            order by o.priority asc, o.id asc
            """)
    List<Offer> findActiveInWindow(@Param("now") Instant now);
}