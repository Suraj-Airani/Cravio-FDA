package com.cravio.dao.impl;

import java.util.List;

import com.cravio.dao.OrderDAO;
import com.cravio.model.Order;
import com.cravio.model.OrderItem;

public class OrderDAOImpl extends BaseHibernateDAO implements OrderDAO {

    @Override
    public Order save(Order order) {
        return executeWrite(session -> {
            session.persist(order);
            return order;
        });
    }

    @Override
    public Order placeOrder(Order order, List<OrderItem> items, boolean clearUserCart) {
        return executeWrite(session -> {
            if (clearUserCart) {
                int cleared = session.createMutationQuery("DELETE FROM Cart c WHERE c.userId = :userId")
                        .setParameter("userId", order.getUserId())
                        .executeUpdate();
                if (cleared == 0) {
                    return null;
                }
            }

            session.persist(order);
            session.flush();

            if (items != null && !items.isEmpty()) {
                int orderId = order.getId();
                for (OrderItem item : items) {
                    item.setOrderId(orderId);
                }
                persistBatch(session, items);
            }
            return order;
        });
    }

    @Override
    public Order findById(int id) {
        return executeRead(session -> session.find(Order.class, id));
    }

    @Override
    public Order findByIdAndUserId(int id, int userId) {
        return executeRead(session -> session.createSelectionQuery(
                "FROM Order o WHERE o.id = :id AND o.userId = :userId", Order.class)
                .setParameter("id", id)
                .setParameter("userId", userId)
                .setReadOnly(true)
                .setMaxResults(1)
                .uniqueResult());
    }

    @Override
    public List<Order> findByUserId(int userId) {
        return executeRead(session -> session.createSelectionQuery(
                "FROM Order o WHERE o.userId = :userId ORDER BY o.createdAt DESC, o.id DESC",
                Order.class)
                .setParameter("userId", userId)
                .setReadOnly(true)
                .getResultList());
    }

    @Override
    public boolean updateStatus(int orderId, Order.Status status) {
        return executeWrite(session -> session.createMutationQuery(
                "UPDATE Order o SET o.status = :status WHERE o.id = :id")
                .setParameter("status", status)
                .setParameter("id", orderId)
                .executeUpdate() > 0);
    }

    @Override
    public boolean cancelOrder(int orderId, int userId) {
        return executeWrite(session -> session.createMutationQuery(
                "UPDATE Order o SET o.status = :cancelled "
                        + "WHERE o.id = :id AND o.userId = :userId "
                        + "AND (o.status = :pending OR o.status = :confirmed)")
                .setParameter("cancelled", Order.Status.CANCELLED)
                .setParameter("id", orderId)
                .setParameter("userId", userId)
                .setParameter("pending", Order.Status.PENDING)
                .setParameter("confirmed", Order.Status.CONFIRMED)
                .executeUpdate() > 0);
    }
}
