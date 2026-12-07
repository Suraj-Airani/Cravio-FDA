package com.cravio.dao.impl;

import java.util.Collection;
import java.util.Collections;
import java.util.List;

import com.cravio.dao.OrderItemDAO;
import com.cravio.model.OrderItem;

public class OrderItemDAOImpl extends BaseHibernateDAO implements OrderItemDAO {

    @Override
    public OrderItem save(OrderItem orderItem) {
        return executeWrite(session -> {
            session.persist(orderItem);
            return orderItem;
        });
    }

    @Override
    public void saveAll(List<OrderItem> items) {
        if (items == null || items.isEmpty()) {
            return;
        }
        executeWrite(session -> {
            persistBatch(session, items);
            return null;
        });
    }

    @Override
    public List<OrderItem> findByOrderId(int orderId) {
        return executeRead(session -> session.createSelectionQuery(
                "FROM OrderItem oi WHERE oi.orderId = :orderId ORDER BY oi.id ASC",
                OrderItem.class)
                .setParameter("orderId", orderId)
                .setReadOnly(true)
                .getResultList());
    }

    @Override
    public List<OrderItem> findByOrderIds(Collection<Integer> orderIds) {
        if (orderIds == null || orderIds.isEmpty()) {
            return Collections.emptyList();
        }
        return executeRead(session -> session.createSelectionQuery(
                "FROM OrderItem oi WHERE oi.orderId IN (:orderIds) ORDER BY oi.orderId ASC, oi.id ASC",
                OrderItem.class)
                .setParameter("orderIds", orderIds)
                .setReadOnly(true)
                .getResultList());
    }
}
