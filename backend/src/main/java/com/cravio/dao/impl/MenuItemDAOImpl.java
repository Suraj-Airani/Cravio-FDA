package com.cravio.dao.impl;

import java.util.Collection;
import java.util.Collections;
import java.util.List;

import com.cravio.dao.MenuItemDAO;
import com.cravio.model.MenuItem;

public class MenuItemDAOImpl extends BaseHibernateDAO implements MenuItemDAO {

    @Override
    public MenuItem save(MenuItem menuItem) {
        return executeWrite(session -> {
            session.persist(menuItem);
            return menuItem;
        });
    }

    @Override
    public MenuItem findById(int id) {
        return executeRead(session -> session.find(MenuItem.class, id));
    }

    @Override
    public List<MenuItem> findByRestaurantId(int restaurantId) {
        return findByRestaurant(restaurantId, false);
    }

    @Override
    public List<MenuItem> findAvailableByRestaurantId(int restaurantId) {
        return findByRestaurant(restaurantId, true);
    }

    private List<MenuItem> findByRestaurant(int restaurantId, boolean onlyAvailable) {
        String hql = onlyAvailable
                ? "FROM MenuItem m WHERE m.restaurantId = :restaurantId AND m.isAvailable = true ORDER BY m.id ASC"
                : "FROM MenuItem m WHERE m.restaurantId = :restaurantId ORDER BY m.id ASC";

        return executeRead(session -> session.createSelectionQuery(hql, MenuItem.class)
                .setParameter("restaurantId", restaurantId)
                .setReadOnly(true)
                .getResultList());
    }

    @Override
    public List<MenuItem> findByIds(Collection<Integer> ids) {
        if (ids == null || ids.isEmpty()) {
            return Collections.emptyList();
        }
        return executeRead(session -> session.createSelectionQuery(
                "FROM MenuItem m WHERE m.id IN (:ids)", MenuItem.class)
                .setParameter("ids", ids)
                .setReadOnly(true)
                .getResultList());
    }
}
