
package org.example.backend.catalog.repository;

import org.example.backend.catalog.domain.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository
        extends JpaRepository<Product, Long> {

    List<Product> findByCategory_Id(Long categoryId);

    List<Product> findByNameContainingIgnoreCase(String name);

    Optional<Product> findByName(String name);

    List<Product> findByCategory_IdAndPriceLessThanEqual(
            Long categoryId,
            java.math.BigDecimal price
    );
}
