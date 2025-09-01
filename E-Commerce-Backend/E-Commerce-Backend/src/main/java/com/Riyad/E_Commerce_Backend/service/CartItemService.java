package com.Riyad.E_Commerce_Backend.service;

import com.Riyad.E_Commerce_Backend.exception.CartItemException;
import com.Riyad.E_Commerce_Backend.exception.UserException;
import com.Riyad.E_Commerce_Backend.model.Cart;
import com.Riyad.E_Commerce_Backend.model.CartItem;
import com.Riyad.E_Commerce_Backend.model.Product;

public interface CartItemService {
    public CartItem createCartItem(CartItem cartItem);

    public CartItem updateCartItem(Long userId, Long id, CartItem cartItem) throws CartItemException, UserException;

    public CartItem isCartItemExist(Cart cart, Product product, String size, Long userId);

    public void removeCartItem(Long userId, Long cartItemId) throws CartItemException, UserException;

    public CartItem findCartItemById(Long cartItemId) throws CartItemException;
}
