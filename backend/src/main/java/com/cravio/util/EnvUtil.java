package com.cravio.util;

import java.io.InputStream;
import java.util.Properties;

import io.github.cdimascio.dotenv.Dotenv;

public final class EnvUtil {

    private static final Dotenv DOTENV = Dotenv.configure()
            .ignoreIfMissing()
            .load();

    private static final Properties CLASSPATH_ENV = loadClasspathEnv();

    private EnvUtil() {
    }

    private static Properties loadClasspathEnv() {
        Properties props = new Properties();
        try (InputStream in = EnvUtil.class.getClassLoader().getResourceAsStream(".env")) {
            if (in != null) {
                props.load(in);
            }
        } catch (Exception ignored) {
            // Optional fallback when running inside a servlet container
        }
        return props;
    }

    public static String get(String key) {
        String value = System.getenv(key);
        if (value == null) {
            value = DOTENV.get(key);
        }
        if (value == null) {
            value = CLASSPATH_ENV.getProperty(key);
        }
        if (value == null) {
            return null;
        }
        return value.trim().replaceAll("^['\"]|['\"]$", "");
    }
}
