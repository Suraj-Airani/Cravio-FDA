package com.cravio.dao.impl;

import com.cravio.dao.PaymentDAO;
import com.cravio.model.Order;
import com.cravio.model.Payment;

public class PaymentDAOImpl extends BaseHibernateDAO implements PaymentDAO {

    @Override
    public Payment save(Payment payment) {
        return executeWrite(session -> {
            session.persist(payment);
            return payment;
        });
    }

    @Override
    public Payment findById(int id) {
        return executeRead(session -> session.find(Payment.class, id));
    }

    @Override
    public Payment findByOrderId(int orderId) {
        return executeRead(session -> session.createSelectionQuery(
                "FROM Payment p WHERE p.orderId = :orderId", Payment.class)
                .setParameter("orderId", orderId)
                .setReadOnly(true)
                .setMaxResults(1)
                .uniqueResult());
    }

    @Override
    public boolean updateStatusByOrderId(int orderId, Payment.Status status) {
        return executeWrite(session -> session.createMutationQuery(
                "UPDATE Payment p SET p.status = :status WHERE p.orderId = :orderId")
                .setParameter("status", status)
                .setParameter("orderId", orderId)
                .executeUpdate() > 0);
    }

    @Override
    public boolean updatePaymentAndOrderStatus(int orderId, Payment.Status paymentStatus,
            Order.Status orderStatus) {
        return executeWrite(session -> {
            int paymentUpdated = session.createMutationQuery(
                    "UPDATE Payment p SET p.status = :status WHERE p.orderId = :orderId")
                    .setParameter("status", paymentStatus)
                    .setParameter("orderId", orderId)
                    .executeUpdate();
            if (paymentUpdated == 0) {
                return false;
            }
            session.createMutationQuery(
                    "UPDATE Order o SET o.status = :status WHERE o.id = :orderId")
                    .setParameter("status", orderStatus)
                    .setParameter("orderId", orderId)
                    .executeUpdate();
            return true;
        });
    }
}
