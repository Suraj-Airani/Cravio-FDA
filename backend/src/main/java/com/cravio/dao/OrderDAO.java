package com.cravio.dao;

import java.util.List;

import com.cravio.model.Order;
import com.cravio.model.OrderItem;

public interface OrderDAO {

    Order save(Order order);

    Order placeOrder(Order order, List<OrderItem> items, boolean clearUserCart);

    Order findById(int id);

    Order findByIdAndUserId(int id, int userId);

    List<Order> findByUserId(int userId);

    boolean updateStatus(int orderId, Order.Status status);

    boolean cancelOrder(int orderId, int userId);
}
