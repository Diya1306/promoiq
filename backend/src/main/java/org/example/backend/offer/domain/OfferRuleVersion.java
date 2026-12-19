package org.example.backend.offer.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.Immutable;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Instant;

@Entity
@Table(name = "offer_rule_version")
@Immutable
@Getter
@Setter
@NoArgsConstructor
public class OfferRuleVersion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "offer_id", nullable = false, updatable = false)
    private Offer offer;

    @Column(name = "version_no", nullable = false, updatable = false)
    private int versionNo;

    // conditions only
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "rule_json", nullable = false, updatable = false, columnDefinition = "jsonb")
    private String ruleJson;

    // benefit only
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "benefit_json", nullable = false, updatable = false, columnDefinition = "jsonb")
    private String benefitJson;

    @Column(name = "created_by", updatable = false)
    private String createdBy;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }
}