package com.Riyad.E_Commerce_Backend.service;

import com.Riyad.E_Commerce_Backend.exception.ProductException;
import com.Riyad.E_Commerce_Backend.model.Cart;
import com.Riyad.E_Commerce_Backend.model.User;
import com.Riyad.E_Commerce_Backend.request.AddItemRequest;

public interface CartService {
    public Cart createCart(User user);

    public String addCartItem(Long userId, AddItemRequest req) throws ProductException;

    public Cart findUserCart(Long userId);
}
