package com.cravio.servlets;

import java.io.IOException;
import java.util.regex.Pattern;

import org.hibernate.exception.ConstraintViolationException;

import com.cravio.dao.UserDAO;
import com.cravio.dao.impl.UserDAOImpl;
import com.cravio.model.User;
import com.cravio.util.JsonUtil;
import com.cravio.util.PasswordUtil;
import com.cravio.util.ServletUtil;
import com.google.gson.JsonObject;
import com.google.gson.JsonSyntaxException;

import jakarta.persistence.PersistenceException;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/auth/register")
public class RegisterServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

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

        String name = ServletUtil.getString(body, "name");
        String email = ServletUtil.getString(body, "email");
        String password = ServletUtil.getString(body, "password");
        String phone = ServletUtil.getString(body, "phone");

        if (name == null || name.isBlank()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Name is required");
            return;
        }
        if (email == null || !EMAIL_PATTERN.matcher(email.trim()).matches()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid email is required");
            return;
        }
        if (password == null || password.length() < 6) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST,
                    "Password must be at least 6 characters");
            return;
        }

        String normalizedEmail = email.trim().toLowerCase();
        if (userDAO.existsByEmail(normalizedEmail)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_CONFLICT, "Email is already registered");
            return;
        }

        String normalizedPhone = (phone != null && !phone.isBlank()) ? phone.trim() : null;
        String passwordHash = PasswordUtil.hash(password);

        try {
            User created = userDAO.save(new User(name.trim(), normalizedEmail, passwordHash, normalizedPhone));
            JsonUtil.sendJson(resp, HttpServletResponse.SC_CREATED, ServletUtil.toUserPayload(created));
        } catch (PersistenceException e) {
            if (e instanceof ConstraintViolationException || e.getCause() instanceof ConstraintViolationException) {
                JsonUtil.sendError(resp, HttpServletResponse.SC_CONFLICT, "Email is already registered");
                return;
            }
            throw e;
        }
    }
}
