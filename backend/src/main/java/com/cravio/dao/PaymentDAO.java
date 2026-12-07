package com.cravio.dao;

import com.cravio.model.Order;
import com.cravio.model.Payment;

public interface PaymentDAO {

    Payment save(Payment payment);

    Payment findById(int id);

    Payment findByOrderId(int orderId);

    boolean updateStatusByOrderId(int orderId, Payment.Status status);

    boolean updatePaymentAndOrderStatus(int orderId, Payment.Status paymentStatus, Order.Status orderStatus);
}
