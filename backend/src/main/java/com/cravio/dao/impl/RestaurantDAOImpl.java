package com.cravio.dao.impl;

import java.util.List;

import org.hibernate.query.SelectionQuery;

import com.cravio.dao.RestaurantDAO;
import com.cravio.model.Restaurant;

public class RestaurantDAOImpl extends BaseHibernateDAO implements RestaurantDAO {

    @Override
    public Restaurant save(Restaurant restaurant) {
        return executeWrite(session -> {
            session.persist(restaurant);
            return restaurant;
        });
    }

    @Override
    public Restaurant findById(int id) {
        return executeRead(session -> session.find(Restaurant.class, id));
    }

    @Override
    public List<Restaurant> findAllActive() {
        return findActiveRestaurants(null, null, 0, 0);
    }

    @Override
    public List<Restaurant> findActiveRestaurants(String search, String cuisine) {
        return findActiveRestaurants(search, cuisine, 0, 0);
    }

    @Override
    public List<Restaurant> findActiveRestaurants(String search, String cuisine, int offset, int limit) {
        boolean hasSearch = search != null && !search.isBlank();
        boolean hasCuisine = cuisine != null && !cuisine.isBlank();

        StringBuilder hql = new StringBuilder("FROM Restaurant r WHERE r.isActive = true");
        if (hasCuisine) {
            hql.append(" AND LOWER(r.cuisineType) = :cuisine");
        }
        if (hasSearch) {
            hql.append(" AND (LOWER(r.name) LIKE :search ESCAPE '!' "
                    + "OR LOWER(r.cuisineType) LIKE :search ESCAPE '!')");
        }
        hql.append(" ORDER BY r.rating DESC, r.id ASC");

        return executeRead(session -> {
            SelectionQuery<Restaurant> query = session.createSelectionQuery(hql.toString(), Restaurant.class)
                    .setReadOnly(true);

            if (hasCuisine) {
                query.setParameter("cuisine", cuisine.trim().toLowerCase());
            }
            if (hasSearch) {
                String escaped = search.trim().toLowerCase()
                        .replace("!", "!!")
                        .replace("%", "!%")
                        .replace("_", "!_");
                query.setParameter("search", "%" + escaped + "%");
            }
            if (offset > 0) {
                query.setFirstResult(offset);
            }
            if (limit > 0) {
                query.setMaxResults(limit);
            }
            return query.getResultList();
        });
    }
}
