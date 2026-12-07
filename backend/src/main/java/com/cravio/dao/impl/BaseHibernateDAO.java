package com.cravio.dao.impl;

import java.util.List;
import java.util.function.Function;

import org.hibernate.Session;
import org.hibernate.Transaction;

import com.cravio.util.HibernateUtil;

abstract class BaseHibernateDAO {

    private static final int BATCH_SIZE = 50;

    protected <T> T executeRead(Function<Session, T> action) {
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            session.setDefaultReadOnly(true);
            return action.apply(session);
        }
    }

    protected <T> T executeWrite(Function<Session, T> action) {
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            Transaction tx = session.beginTransaction();
            try {
                T result = action.apply(session);
                tx.commit();
                return result;
            } catch (RuntimeException | Error e) {
                if (tx.isActive()) {
                    try {
                        tx.rollback();
                    } catch (RuntimeException rbEx) {
                        e.addSuppressed(rbEx);
                    }
                }
                throw e;
            }
        }
    }

    protected void persistBatch(Session session, List<?> entities) {
        for (int i = 0; i < entities.size(); i++) {
            session.persist(entities.get(i));
            if ((i + 1) % BATCH_SIZE == 0) {
                session.flush();
                session.clear();
            }
        }
    }
}
