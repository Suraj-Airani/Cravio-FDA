package com.cravio.servlets;

import java.io.IOException;

import com.cravio.dao.UserDAO;
import com.cravio.dao.impl.UserDAOImpl;
import com.cravio.model.User;
import com.cravio.util.JsonUtil;
import com.cravio.util.PasswordUtil;
import com.cravio.util.ServletUtil;
import com.google.gson.JsonObject;
import com.google.gson.JsonSyntaxException;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

@WebServlet("/api/auth/login")
public class LoginServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;
    private static final int SESSION_TIMEOUT_SECONDS = 24 * 60 * 60;

    private final UserDAO userDAO = new UserDAOImpl();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        JsonObject body;
        try {
            body = JsonUtil.readJsonObject(req);
        } catch (JsonSyntaxException e) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid JSON payload");
            return;
        }

        String email = ServletUtil.getString(body, "email");
        String password = ServletUtil.getString(body, "password");

        if (email == null || email.isBlank() || password == null || password.isEmpty()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Email and password are required");
            return;
        }

        User user = userDAO.findByEmail(email.trim().toLowerCase());
        if (user == null || !PasswordUtil.verify(password, user.getPasswordHash())) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Invalid email or password");
            return;
        }

        HttpSession oldSession = req.getSession(false);
        if (oldSession != null) {
            oldSession.invalidate();
        }
        HttpSession session = req.getSession(true);
        session.setAttribute(ServletUtil.SESSION_USER_ID, user.getId());
        session.setMaxInactiveInterval(SESSION_TIMEOUT_SECONDS);

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, ServletUtil.toUserPayload(user));
    }
}
