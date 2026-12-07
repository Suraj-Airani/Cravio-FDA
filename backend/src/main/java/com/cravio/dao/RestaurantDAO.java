package com.cravio.dao;

import java.util.List;

import com.cravio.model.Restaurant;

public interface RestaurantDAO {

    Restaurant save(Restaurant restaurant);

    Restaurant findById(int id);

    List<Restaurant> findAllActive();

    List<Restaurant> findActiveRestaurants(String search, String cuisine);

    List<Restaurant> findActiveRestaurants(String search, String cuisine, int offset, int limit);
}
