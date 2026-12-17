package org.example.backend.offer.repository;

import org.example.backend.offer.domain.OfferGroup;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OfferGroupRepository extends JpaRepository<OfferGroup, Long> {

    Optional<OfferGroup> findByNameIgnoreCase(String name);
}