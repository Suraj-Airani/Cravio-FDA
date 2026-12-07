package com.cravio.dao;

import com.cravio.model.User;

public interface UserDAO {

    User save(User user);

    User findById(int id);

    User findByEmail(String email);

    boolean existsByEmail(String email);

    boolean updateProfile(int userId, String name, String phone);

    boolean update(User user);
}
