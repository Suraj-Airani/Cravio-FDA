package com.cravio.dao;

import java.util.Collection;
import java.util.List;

import com.cravio.model.MenuItem;

public interface MenuItemDAO {

    MenuItem save(MenuItem menuItem);

    MenuItem findById(int id);

    List<MenuItem> findByRestaurantId(int restaurantId);

    List<MenuItem> findAvailableByRestaurantId(int restaurantId);

    List<MenuItem> findByIds(Collection<Integer> ids);
}
