package com.Riyad.E_Commerce_Backend.repository;

import com.Riyad.E_Commerce_Backend.model.Cart;
import com.Riyad.E_Commerce_Backend.model.CartItem;
import com.Riyad.E_Commerce_Backend.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    @Query("SELECT c From CartItem c Where c.cart=:cart And c.product=:product And c.size=:size And c.userId=:userId")
    public CartItem isCartItemExist(@Param("cart") Cart cart, @Param("product") Product product, @Param("size") String size,
                                    @Param("userId") Long userId);
}
