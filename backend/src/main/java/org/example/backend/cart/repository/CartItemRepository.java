
package org.example.backend.cart.repository;

import org.example.backend.cart.domain.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CartItemRepository
        extends JpaRepository<CartItem, Long> {

    List<CartItem> findByCart_Id(Long cartId);

    List<CartItem> findByCart_IdAndProduct_Id(
            Long cartId,
            Long productId
    );

    void deleteByCart_Id(Long cartId);
}
