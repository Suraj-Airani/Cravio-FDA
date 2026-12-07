package com.cravio.util;

import org.hibernate.Session;

public class TestConnection {

    public static void main(String[] args) {
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {

            String dbName = session
                    .createNativeQuery("SELECT DATABASE()", String.class)
                    .getSingleResult();

            String version = session
                    .createNativeQuery("SELECT VERSION()", String.class)
                    .getSingleResult();

            System.out.println("=====================================");
            System.out.println("CONNECTION SUCCESSFUL");
            System.out.println("Database : " + dbName);
            System.out.println("Version  : " + version);
            System.out.println("=====================================");

        } catch (Exception e) {
            System.out.println("=====================================");
            System.out.println("CONNECTION FAILED");
            System.out.println("=====================================");
            e.printStackTrace();
        } finally {
            HibernateUtil.shutdown();
        }
    }
}