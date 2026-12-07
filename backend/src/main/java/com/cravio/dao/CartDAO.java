package com.cravio.dao;

import java.util.List;

import com.cravio.model.Cart;

public interface CartDAO {

    Cart addOrIncrement(Cart cart);

    Cart findById(int id);

    Cart findByIdAndUserId(int id, int userId);

    List<Cart> findByUserId(int userId);

    boolean updateQuantity(int cartId, int userId, int quantity);

    boolean deleteByIdAndUserId(int cartId, int userId);

    int clearByUserId(int userId);
}
