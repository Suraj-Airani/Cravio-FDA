package com.cravio.dao.impl;

import java.util.List;

import com.cravio.dao.AddressDAO;
import com.cravio.model.Address;

public class AddressDAOImpl extends BaseHibernateDAO implements AddressDAO {

    @Override
    public Address save(Address address) {
        return executeWrite(session -> {
            if (address.isDefault()) {
                session.createMutationQuery(
                        "UPDATE Address a SET a.isDefault = false "
                                + "WHERE a.userId = :userId AND a.isDefault = true")
                        .setParameter("userId", address.getUserId())
                        .executeUpdate();
            }
            session.persist(address);
            return address;
        });
    }

    @Override
    public Address findById(int id) {
        return executeRead(session -> session.find(Address.class, id));
    }

    @Override
    public Address findByIdAndUserId(int id, int userId) {
        return executeRead(session -> session.createSelectionQuery(
                "FROM Address a WHERE a.id = :id AND a.userId = :userId", Address.class)
                .setParameter("id", id)
                .setParameter("userId", userId)
                .setReadOnly(true)
                .setMaxResults(1)
                .uniqueResult());
    }

    @Override
    public List<Address> findByUserId(int userId) {
        return executeRead(session -> session.createSelectionQuery(
                "FROM Address a WHERE a.userId = :userId ORDER BY a.isDefault DESC, a.id DESC",
                Address.class)
                .setParameter("userId", userId)
                .setReadOnly(true)
                .getResultList());
    }

    @Override
    public boolean update(Address address) {
        return executeWrite(session -> {
            int updated = session.createMutationQuery(
                    "UPDATE Address a SET a.addressLine = :addressLine, a.city = :city, "
                            + "a.pincode = :pincode, a.isDefault = :isDefault "
                            + "WHERE a.id = :id AND a.userId = :userId")
                    .setParameter("addressLine", address.getAddressLine())
                    .setParameter("city", address.getCity())
                    .setParameter("pincode", address.getPincode())
                    .setParameter("isDefault", address.isDefault())
                    .setParameter("id", address.getId())
                    .setParameter("userId", address.getUserId())
                    .executeUpdate();

            if (updated > 0 && address.isDefault()) {
                session.createMutationQuery(
                        "UPDATE Address a SET a.isDefault = false "
                                + "WHERE a.userId = :userId AND a.id <> :id AND a.isDefault = true")
                        .setParameter("userId", address.getUserId())
                        .setParameter("id", address.getId())
                        .executeUpdate();
            }
            return updated > 0;
        });
    }

    @Override
    public boolean deleteByIdAndUserId(int id, int userId) {
        return executeWrite(session -> session.createMutationQuery(
                "DELETE FROM Address a WHERE a.id = :id AND a.userId = :userId")
                .setParameter("id", id)
                .setParameter("userId", userId)
                .executeUpdate() > 0);
    }
}
