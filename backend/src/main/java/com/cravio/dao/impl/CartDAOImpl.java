package com.cravio.dao.impl;

import java.util.List;

import com.cravio.dao.CartDAO;
import com.cravio.model.Cart;

public class CartDAOImpl extends BaseHibernateDAO implements CartDAO {

    @Override
    public Cart addOrIncrement(Cart cart) {
        int quantityToAdd = cart.getQuantity() > 0 ? cart.getQuantity() : 1;
        return executeWrite(session -> {
            Cart existing = session.createSelectionQuery(
                    "FROM Cart c WHERE c.userId = :userId AND c.menuItemId = :menuItemId", Cart.class)
                    .setParameter("userId", cart.getUserId())
                    .setParameter("menuItemId", cart.getMenuItemId())
                    .setMaxResults(1)
                    .uniqueResult();

            if (existing != null) {
                existing.setQuantity(existing.getQuantity() + quantityToAdd);
                return existing;
            }
            cart.setQuantity(quantityToAdd);
            session.persist(cart);
            return cart;
        });
    }

    @Override
    public Cart findById(int id) {
        return executeRead(session -> session.find(Cart.class, id));
    }

    @Override
    public Cart findByIdAndUserId(int id, int userId) {
        return executeRead(session -> session.createSelectionQuery(
                "FROM Cart c WHERE c.id = :id AND c.userId = :userId", Cart.class)
                .setParameter("id", id)
                .setParameter("userId", userId)
                .setReadOnly(true)
                .setMaxResults(1)
                .uniqueResult());
    }

    @Override
    public List<Cart> findByUserId(int userId) {
        return executeRead(session -> session.createSelectionQuery(
                "FROM Cart c WHERE c.userId = :userId ORDER BY c.id ASC", Cart.class)
                .setParameter("userId", userId)
                .setReadOnly(true)
                .getResultList());
    }

    @Override
    public boolean updateQuantity(int cartId, int userId, int quantity) {
        return executeWrite(session -> session.createMutationQuery(
                "UPDATE Cart c SET c.quantity = :quantity WHERE c.id = :id AND c.userId = :userId")
                .setParameter("quantity", quantity)
                .setParameter("id", cartId)
                .setParameter("userId", userId)
                .executeUpdate() > 0);
    }

    @Override
    public boolean deleteByIdAndUserId(int cartId, int userId) {
        return executeWrite(session -> session.createMutationQuery(
                "DELETE FROM Cart c WHERE c.id = :id AND c.userId = :userId")
                .setParameter("id", cartId)
                .setParameter("userId", userId)
                .executeUpdate() > 0);
    }

    @Override
    public int clearByUserId(int userId) {
        return executeWrite(session -> session.createMutationQuery(
                "DELETE FROM Cart c WHERE c.userId = :userId")
                .setParameter("userId", userId)
                .executeUpdate());
    }
}
