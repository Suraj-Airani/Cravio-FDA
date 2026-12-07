package com.cravio.dao;

import java.util.List;

import com.cravio.model.Address;

public interface AddressDAO {

    Address save(Address address);

    Address findById(int id);

    Address findByIdAndUserId(int id, int userId);

    List<Address> findByUserId(int userId);

    boolean update(Address address);

    boolean deleteByIdAndUserId(int id, int userId);
}
