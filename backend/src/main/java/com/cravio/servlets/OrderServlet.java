package com.cravio.servlets;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.cravio.dao.AddressDAO;
import com.cravio.dao.CartDAO;
import com.cravio.dao.MenuItemDAO;
import com.cravio.dao.OrderDAO;
import com.cravio.dao.OrderItemDAO;
import com.cravio.dao.impl.AddressDAOImpl;
import com.cravio.dao.impl.CartDAOImpl;
import com.cravio.dao.impl.MenuItemDAOImpl;
import com.cravio.dao.impl.OrderDAOImpl;
import com.cravio.dao.impl.OrderItemDAOImpl;
import com.cravio.dto.OrderResponse;
import com.cravio.model.Address;
import com.cravio.model.Cart;
import com.cravio.model.MenuItem;
import com.cravio.model.Order;
import com.cravio.model.OrderItem;
import com.cravio.util.JsonUtil;
import com.cravio.util.ServletUtil;
import com.google.gson.JsonObject;
import com.google.gson.JsonSyntaxException;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/orders/*")
public class OrderServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;
    private static final Pattern CANCEL_PATH_PATTERN = Pattern.compile("^/(\\d+)/cancel/?$");

    private final OrderDAO orderDAO = new OrderDAOImpl();
    private final OrderItemDAO orderItemDAO = new OrderItemDAOImpl();
    private final CartDAO cartDAO = new CartDAOImpl();
    private final AddressDAO addressDAO = new AddressDAOImpl();
    private final MenuItemDAO menuItemDAO = new MenuItemDAOImpl();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        String pathInfo = req.getPathInfo();
        if (pathInfo != null && !"/".equals(pathInfo)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Endpoint not found");
            return;
        }

        JsonObject body;
        try {
            body = JsonUtil.readJsonObject(req);
        } catch (JsonSyntaxException e) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid JSON payload");
            return;
        }

        Integer addressId = ServletUtil.getInt(body, "addressId", "address_id");
        if (addressId == null || addressId <= 0) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid addressId is required");
            return;
        }

        Address address = addressDAO.findByIdAndUserId(addressId, userId);
        if (address == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Delivery address not found");
            return;
        }

        List<Cart> cartItems = cartDAO.findByUserId(userId);
        if (cartItems.isEmpty()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Cart is empty");
            return;
        }

        List<Integer> menuItemIds = new ArrayList<>(cartItems.size());
        for (Cart cartItem : cartItems) {
            menuItemIds.add(cartItem.getMenuItemId());
        }
        List<MenuItem> menuItems = menuItemDAO.findByIds(menuItemIds);
        Map<Integer, MenuItem> menuById = new HashMap<>(menuItems.size() * 2);
        for (MenuItem item : menuItems) {
            menuById.put(item.getId(), item);
        }

        Integer restaurantId = null;
        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>(cartItems.size());

        for (Cart cartItem : cartItems) {
            MenuItem menuItem = menuById.get(cartItem.getMenuItemId());
            if (menuItem == null) {
                JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST,
                        "Cart references a menu item that no longer exists");
                return;
            }
            if (!menuItem.isAvailable()) {
                JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST,
                        menuItem.getName() + " is currently unavailable");
                return;
            }
            if (restaurantId == null) {
                restaurantId = menuItem.getRestaurantId();
            } else if (restaurantId != menuItem.getRestaurantId()) {
                JsonUtil.sendError(resp, HttpServletResponse.SC_CONFLICT,
                        "Cart contains items from multiple restaurants");
                return;
            }

            BigDecimal lineTotal = menuItem.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity()));
            totalAmount = totalAmount.add(lineTotal);
            orderItems.add(new OrderItem(0, menuItem.getId(), menuItem.getName(),
                    cartItem.getQuantity(), menuItem.getPrice()));
        }

        Order order = new Order(userId, addressId, restaurantId, totalAmount, Order.Status.PENDING);
        Order placed = orderDAO.placeOrder(order, orderItems, true);
        if (placed == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_CONFLICT, "Cart is empty or already checked out");
            return;
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_CREATED, OrderResponse.from(placed, orderItems));
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        String pathInfo = req.getPathInfo();
        if (pathInfo == null || "/".equals(pathInfo)) {
            List<Order> orders = orderDAO.findByUserId(userId);
            if (orders.isEmpty()) {
                JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, Collections.emptyList());
                return;
            }

            List<Integer> orderIds = new ArrayList<>(orders.size());
            for (Order order : orders) {
                orderIds.add(order.getId());
            }
            List<OrderItem> allItems = orderItemDAO.findByOrderIds(orderIds);
            Map<Integer, List<OrderItem>> itemsByOrderId = new HashMap<>(orders.size() * 2);
            for (OrderItem item : allItems) {
                itemsByOrderId.computeIfAbsent(item.getOrderId(), k -> new ArrayList<>()).add(item);
            }

            List<OrderResponse> payload = new ArrayList<>(orders.size());
            for (Order order : orders) {
                List<OrderItem> items = itemsByOrderId.getOrDefault(order.getId(), Collections.emptyList());
                payload.add(OrderResponse.from(order, items));
            }
            JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, payload);
            return;
        }

        Integer orderId = ServletUtil.parsePathId(pathInfo);
        if (orderId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid order ID is required");
            return;
        }

        Order order = orderDAO.findByIdAndUserId(orderId, userId);
        if (order == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Order not found");
            return;
        }

        List<OrderItem> items = orderItemDAO.findByOrderId(orderId);
        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, OrderResponse.from(order, items));
    }

    @Override
    protected void doPut(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        String pathInfo = req.getPathInfo();
        if (pathInfo == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Endpoint not found");
            return;
        }

        Matcher cancelMatcher = CANCEL_PATH_PATTERN.matcher(pathInfo);
        if (!cancelMatcher.matches()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Endpoint not found");
            return;
        }

        int orderId = Integer.parseInt(cancelMatcher.group(1));
        boolean cancelled = orderDAO.cancelOrder(orderId, userId);
        if (!cancelled) {
            Order existing = orderDAO.findByIdAndUserId(orderId, userId);
            if (existing == null) {
                JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Order not found");
            } else {
                JsonUtil.sendError(resp, HttpServletResponse.SC_CONFLICT,
                        "Order cannot be cancelled in status: " + existing.getStatus());
            }
            return;
        }

        Order updated = orderDAO.findByIdAndUserId(orderId, userId);
        List<OrderItem> items = orderItemDAO.findByOrderId(orderId);
        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, OrderResponse.from(updated, items));
    }
}
