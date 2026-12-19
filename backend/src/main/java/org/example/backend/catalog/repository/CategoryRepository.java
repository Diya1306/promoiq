
package org.example.backend.catalog.repository;

import org.example.backend.catalog.domain.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository
        extends JpaRepository<Category, Long> {

    Optional<Category> findByName(String name);

    List<Category> findByParent_Id(Long parentId);

    List<Category> findByParentIsNull();

    boolean existsByName(String name);
}
