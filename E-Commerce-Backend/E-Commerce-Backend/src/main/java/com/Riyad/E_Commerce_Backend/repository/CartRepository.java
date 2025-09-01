package com.Riyad.E_Commerce_Backend.repository;

import com.Riyad.E_Commerce_Backend.model.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CartRepository extends JpaRepository<Cart, Long> {
    @Query("SELECT c From Cart c Where c.user.id=:userid")
    public Cart findByUserId(@Param("userid") Long userid);
}
