package org.example.backend.offer.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "offer_group")
@Getter
@Setter
@NoArgsConstructor
public class OfferGroup {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(name = "selection_rule", nullable = false, length = 50)
    private String selectionRule = "BEST_OFFER";
}