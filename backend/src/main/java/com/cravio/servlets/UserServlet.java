package com.cravio.servlets;

import java.io.IOException;

import com.cravio.dao.UserDAO;
import com.cravio.dao.impl.UserDAOImpl;
import com.cravio.model.User;
import com.cravio.util.JsonUtil;
import com.cravio.util.ServletUtil;
import com.google.gson.JsonObject;
import com.google.gson.JsonSyntaxException;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet(urlPatterns = { "/api/auth/me", "/api/users/profile" })
public class UserServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;

    private final UserDAO userDAO = new UserDAOImpl();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        String path = req.getServletPath();
        if (!"/api/auth/me".equals(path)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_METHOD_NOT_ALLOWED, "Method not allowed");
            return;
        }

        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        User user = userDAO.findById(userId);
        if (user == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "User not found");
            return;
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, ServletUtil.toUserPayload(user));
    }

    @Override
    protected void doPut(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        String path = req.getServletPath();
        if (!"/api/users/profile".equals(path)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_METHOD_NOT_ALLOWED, "Method not allowed");
            return;
        }

        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        JsonObject body;
        try {
            body = JsonUtil.readJsonObject(req);
        } catch (JsonSyntaxException e) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid JSON payload");
            return;
        }

        String name = ServletUtil.getString(body, "name");
        String phone = ServletUtil.getString(body, "phone");

        if (name == null || name.isBlank()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Name is required");
            return;
        }

        String normalizedPhone = (phone != null && !phone.isBlank()) ? phone.trim() : null;
        boolean updated = userDAO.updateProfile(userId, name.trim(), normalizedPhone);
        if (!updated) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "User not found");
            return;
        }

        User user = userDAO.findById(userId);
        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, ServletUtil.toUserPayload(user));
    }
}
