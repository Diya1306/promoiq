package org.example.backend.offer.repository;

import org.example.backend.offer.domain.OfferRuleVersion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OfferRuleVersionRepository extends JpaRepository<OfferRuleVersion, Long> {

    List<OfferRuleVersion> findByOfferIdOrderByVersionNoDesc(Long offerId);

    Optional<OfferRuleVersion> findByOfferIdAndVersionNo(Long offerId, int versionNo);

    Optional<OfferRuleVersion> findTopByOfferIdOrderByVersionNoDesc(Long offerId);
}