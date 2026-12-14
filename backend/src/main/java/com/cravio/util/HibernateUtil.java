package com.cravio.util;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

import io.github.cdimascio.dotenv.Dotenv;

public class HibernateUtil {

    private static final SessionFactory sessionFactory = buildSessionFactory();

    private static SessionFactory buildSessionFactory() {
        try {
            // Dotenv dotenv = Dotenv.configure()
            // .ignoreIfMissing()
            // .load();
            Dotenv dotenv = Dotenv.configure()
                    .directory("E:/Software/workspace/Cravio/backend")
                    .filename(".env")
                    .load();

            String dbHost = System.getenv("DB_HOST") != null ? System.getenv("DB_HOST") : dotenv.get("DB_HOST");
            String dbPort = System.getenv("DB_PORT") != null ? System.getenv("DB_PORT") : dotenv.get("DB_PORT");
            String dbName = System.getenv("DB_DATABASE") != null ? System.getenv("DB_DATABASE")
                    : dotenv.get("DB_DATABASE");
            String dbUser = System.getenv("DB_USERNAME") != null ? System.getenv("DB_USERNAME")
                    : dotenv.get("DB_USERNAME");
            String dbPassword = System.getenv("DB_PASSWORD") != null ? System.getenv("DB_PASSWORD")
                    : dotenv.get("DB_PASSWORD");
            // =====================================================================

            if (dbHost == null || dbPort == null || dbName == null
                    || dbUser == null || dbPassword == null) {
                throw new IllegalStateException("Database environment values are missing");
                // System.out.println("Database environment values are missing");
            }

            // Concatenate the connection URL
            String url = "jdbc:mysql://" + dbUser + ":"
                    + dbPassword + "@" + dbHost + ":"
                    + dbPort + "/" + dbName
                    + "?sslMode=VERIFY_IDENTITY";

            // System.out.println(url);

            Configuration configuration = new Configuration().configure();
            configuration.setProperty("hibernate.connection.url", url);

            return configuration.buildSessionFactory();

        } catch (Throwable ex) {
            System.err.println("SessionFactory creation failed: " + ex);
            throw new ExceptionInInitializerError(ex);
        }
    }

    public static SessionFactory getSessionFactory() {
        return sessionFactory;
    }

    public static void shutdown() {
        if (sessionFactory != null && !sessionFactory.isClosed()) {
            sessionFactory.close();
        }
    }
}