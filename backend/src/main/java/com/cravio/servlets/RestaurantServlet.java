package com.cravio.servlets;

import java.io.IOException;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.cravio.dao.MenuItemDAO;
import com.cravio.dao.RestaurantDAO;
import com.cravio.dao.impl.MenuItemDAOImpl;
import com.cravio.dao.impl.RestaurantDAOImpl;
import com.cravio.model.MenuItem;
import com.cravio.model.Restaurant;
import com.cravio.util.JsonUtil;
import com.cravio.util.ServletUtil;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/restaurants/*")
public class RestaurantServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;
    private static final Pattern MENU_PATH_PATTERN = Pattern.compile("^/(\\d+)/menu/?$");

    private final RestaurantDAO restaurantDAO = new RestaurantDAOImpl();
    private final MenuItemDAO menuItemDAO = new MenuItemDAOImpl();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        String pathInfo = req.getPathInfo();

        if (pathInfo == null || "/".equals(pathInfo)) {
            String search = req.getParameter("search");
            String cuisine = req.getParameter("cuisine");
            int limit = parsePositiveInt(req.getParameter("limit"), 0);
            int page = parsePositiveInt(req.getParameter("page"), 1);
            int offset = limit > 0 ? (page - 1) * limit : 0;

            List<Restaurant> restaurants = restaurantDAO.findActiveRestaurants(search, cuisine, offset, limit);
            JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, restaurants);
            return;
        }

        Matcher menuMatcher = MENU_PATH_PATTERN.matcher(pathInfo);
        if (menuMatcher.matches()) {
            int restaurantId = Integer.parseInt(menuMatcher.group(1));
            Restaurant restaurant = restaurantDAO.findById(restaurantId);
            if (restaurant == null) {
                JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Restaurant not found");
                return;
            }
            boolean availableOnly = Boolean.parseBoolean(req.getParameter("available"));
            List<MenuItem> items = availableOnly
                    ? menuItemDAO.findAvailableByRestaurantId(restaurantId)
                    : menuItemDAO.findByRestaurantId(restaurantId);
            JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, items);
            return;
        }

        Integer restaurantId = ServletUtil.parsePathId(pathInfo);
        if (restaurantId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid restaurant ID");
            return;
        }

        Restaurant restaurant = restaurantDAO.findById(restaurantId);
        if (restaurant == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Restaurant not found");
            return;
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, restaurant);
    }

    private int parsePositiveInt(String raw, int fallback) {
        if (raw == null || raw.isBlank()) {
            return fallback;
        }
        try {
            int val = Integer.parseInt(raw.trim());
            return val > 0 ? val : fallback;
        } catch (NumberFormatException e) {
            return fallback;
        }
    }
}
