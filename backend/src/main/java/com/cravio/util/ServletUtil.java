package com.cravio.util;

import java.math.BigDecimal;

import com.cravio.dto.UserResponse;
import com.cravio.model.User;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

public final class ServletUtil {

    public static final String SESSION_USER_ID = "userId";

    private ServletUtil() {
    }

    public static Integer getLoggedInUserId(HttpServletRequest req) {
        HttpSession session = req.getSession(false);
        if (session == null) {
            return null;
        }
        Object attr = session.getAttribute(SESSION_USER_ID);
        if (attr instanceof Integer) {
            return (Integer) attr;
        }
        if (attr instanceof Number) {
            return ((Number) attr).intValue();
        }
        return null;
    }

    public static Integer parsePathId(String pathInfo) {
        if (pathInfo == null || pathInfo.isEmpty() || "/".equals(pathInfo)) {
            return null;
        }
        String normalized = pathInfo.startsWith("/") ? pathInfo.substring(1) : pathInfo;
        if (normalized.endsWith("/")) {
            normalized = normalized.substring(0, normalized.length() - 1);
        }
        if (normalized.isEmpty() || normalized.contains("/")) {
            return null;
        }
        try {
            int id = Integer.parseInt(normalized);
            return id > 0 ? id : null;
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public static UserResponse toUserPayload(User user) {
        return UserResponse.from(user);
    }

    public static String getString(JsonObject obj, String... keys) {
        for (String key : keys) {
            JsonElement el = obj.get(key);
            if (el != null && !el.isJsonNull()) {
                return el.getAsString();
            }
        }
        return null;
    }

    public static Integer getInt(JsonObject obj, String... keys) {
        for (String key : keys) {
            JsonElement el = obj.get(key);
            if (el != null && !el.isJsonNull()) {
                try {
                    return el.getAsInt();
                } catch (NumberFormatException | ClassCastException | UnsupportedOperationException e) {
                    return null;
                }
            }
        }
        return null;
    }

    public static boolean getBoolean(JsonObject obj, boolean defaultValue, String... keys) {
        for (String key : keys) {
            JsonElement el = obj.get(key);
            if (el != null && !el.isJsonNull()) {
                return el.getAsBoolean();
            }
        }
        return defaultValue;
    }

    public static BigDecimal getBigDecimal(JsonObject obj, String... keys) {
        for (String key : keys) {
            JsonElement el = obj.get(key);
            if (el != null && !el.isJsonNull()) {
                try {
                    return el.getAsBigDecimal();
                } catch (NumberFormatException | ClassCastException | UnsupportedOperationException e) {
                    return null;
                }
            }
        }
        return null;
    }
}
