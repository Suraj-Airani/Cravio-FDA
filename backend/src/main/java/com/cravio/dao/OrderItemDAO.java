package com.cravio.dao;

import java.util.Collection;
import java.util.List;

import com.cravio.model.OrderItem;

public interface OrderItemDAO {

    OrderItem save(OrderItem orderItem);

    void saveAll(List<OrderItem> items);

    List<OrderItem> findByOrderId(int orderId);

    List<OrderItem> findByOrderIds(Collection<Integer> orderIds);
}
