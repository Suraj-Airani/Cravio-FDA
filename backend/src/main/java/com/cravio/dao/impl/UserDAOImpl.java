package com.cravio.dao.impl;

import com.cravio.dao.UserDAO;
import com.cravio.model.User;

public class UserDAOImpl extends BaseHibernateDAO implements UserDAO {

    @Override
    public User save(User user) {
        return executeWrite(session -> {
            session.persist(user);
            return user;
        });
    }

    @Override
    public User findById(int id) {
        return executeRead(session -> session.find(User.class, id));
    }

    @Override
    public User findByEmail(String email) {
        if (email == null || email.isBlank()) {
            return null;
        }
        String normalizedEmail = email.trim();
        return executeRead(session -> session.createSelectionQuery(
                "FROM User u WHERE u.email = :email", User.class)
                .setParameter("email", normalizedEmail)
                .setReadOnly(true)
                .setMaxResults(1)
                .uniqueResult());
    }

    @Override
    public boolean existsByEmail(String email) {
        if (email == null || email.isBlank()) {
            return false;
        }
        String normalizedEmail = email.trim();
        return executeRead(session -> session.createSelectionQuery(
                "SELECT 1 FROM User u WHERE u.email = :email", Integer.class)
                .setParameter("email", normalizedEmail)
                .setReadOnly(true)
                .setMaxResults(1)
                .uniqueResult() != null);
    }

    @Override
    public boolean updateProfile(int userId, String name, String phone) {
        return executeWrite(session -> session.createMutationQuery(
                "UPDATE User u SET u.name = :name, u.phone = :phone WHERE u.id = :id")
                .setParameter("name", name)
                .setParameter("phone", phone)
                .setParameter("id", userId)
                .executeUpdate() > 0);
    }

    @Override
    public boolean update(User user) {
        return executeWrite(session -> session.createMutationQuery(
                "UPDATE User u SET u.name = :name, u.email = :email, "
                        + "u.passwordHash = :passwordHash, u.phone = :phone WHERE u.id = :id")
                .setParameter("name", user.getName())
                .setParameter("email", user.getEmail())
                .setParameter("passwordHash", user.getPasswordHash())
                .setParameter("phone", user.getPhone())
                .setParameter("id", user.getId())
                .executeUpdate() > 0);
    }
}
