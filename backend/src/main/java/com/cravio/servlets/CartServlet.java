package com.cravio.servlets;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import com.cravio.dao.CartDAO;
import com.cravio.dao.MenuItemDAO;
import com.cravio.dao.impl.CartDAOImpl;
import com.cravio.dao.impl.MenuItemDAOImpl;
import com.cravio.dto.CartResponse;
import com.cravio.dto.CartResponse.CartItemView;
import com.cravio.model.Cart;
import com.cravio.model.MenuItem;
import com.cravio.util.JsonUtil;
import com.cravio.util.ServletUtil;
import com.google.gson.JsonObject;
import com.google.gson.JsonSyntaxException;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/cart/*")
public class CartServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;

    private final CartDAO cartDAO = new CartDAOImpl();
    private final MenuItemDAO menuItemDAO = new MenuItemDAOImpl();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        List<Cart> cartRows = cartDAO.findByUserId(userId);
        if (cartRows.isEmpty()) {
            JsonUtil.sendJson(resp, HttpServletResponse.SC_OK,
                    new CartResponse(Collections.emptyList(), BigDecimal.ZERO));
            return;
        }

        List<Integer> menuItemIds = new ArrayList<>(cartRows.size());
        for (Cart row : cartRows) {
            menuItemIds.add(row.getMenuItemId());
        }
        List<MenuItem> menuItems = menuItemDAO.findByIds(menuItemIds);
        Map<Integer, MenuItem> menuById = new HashMap<>(menuItems.size() * 2);
        for (MenuItem item : menuItems) {
            menuById.put(item.getId(), item);
        }

        List<CartItemView> itemsPayload = new ArrayList<>(cartRows.size());
        BigDecimal subtotal = BigDecimal.ZERO;

        for (Cart row : cartRows) {
            MenuItem menuItem = menuById.get(row.getMenuItemId());
            BigDecimal lineTotal = null;
            if (menuItem != null && menuItem.getPrice() != null) {
                lineTotal = menuItem.getPrice().multiply(BigDecimal.valueOf(row.getQuantity()));
                subtotal = subtotal.add(lineTotal);
            }
            itemsPayload.add(new CartItemView(
                    row.getId(),
                    row.getUserId(),
                    row.getMenuItemId(),
                    row.getQuantity(),
                    row.getCreatedAt(),
                    menuItem,
                    lineTotal
            ));
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, new CartResponse(itemsPayload, subtotal));
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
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

        Integer menuItemId = ServletUtil.getInt(body, "menuItemId", "menu_item_id");
        Integer quantityObj = ServletUtil.getInt(body, "quantity");
        int quantity = quantityObj != null ? quantityObj : 1;

        if (menuItemId == null || menuItemId <= 0) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid menuItemId is required");
            return;
        }
        if (quantity <= 0) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Quantity must be at least 1");
            return;
        }

        MenuItem menuItem = menuItemDAO.findById(menuItemId);
        if (menuItem == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Menu item not found");
            return;
        }
        if (!menuItem.isAvailable()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Menu item is currently unavailable");
            return;
        }

        List<Cart> existingItems = cartDAO.findByUserId(userId);
        if (!existingItems.isEmpty()) {
            boolean alreadyInCart = false;
            for (Cart existing : existingItems) {
                if (existing.getMenuItemId() == menuItemId) {
                    alreadyInCart = true;
                    break;
                }
            }
            if (!alreadyInCart) {
                MenuItem firstExisting = menuItemDAO.findById(existingItems.get(0).getMenuItemId());
                if (firstExisting != null && firstExisting.getRestaurantId() != menuItem.getRestaurantId()) {
                    JsonUtil.sendError(resp, HttpServletResponse.SC_CONFLICT,
                            "Your cart contains items from another restaurant. Clear your cart before adding this item.");
                    return;
                }
            }
        }

        Cart saved = cartDAO.addOrIncrement(new Cart(userId, menuItemId, quantity));
        JsonUtil.sendJson(resp, HttpServletResponse.SC_CREATED, saved);
    }

    @Override
    protected void doPut(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        Integer cartId = ServletUtil.parsePathId(req.getPathInfo());
        if (cartId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid cart item ID is required");
            return;
        }

        JsonObject body;
        try {
            body = JsonUtil.readJsonObject(req);
        } catch (JsonSyntaxException e) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid JSON payload");
            return;
        }

        Integer quantity = ServletUtil.getInt(body, "quantity");
        if (quantity == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Quantity is required");
            return;
        }

        if (quantity <= 0) {
            if (!cartDAO.deleteByIdAndUserId(cartId, userId)) {
                JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Cart item not found");
                return;
            }
            JsonUtil.sendJson(resp, HttpServletResponse.SC_OK,
                    Collections.singletonMap("message", "Item removed from cart"));
            return;
        }

        if (!cartDAO.updateQuantity(cartId, userId, quantity)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Cart item not found");
            return;
        }

        Cart updated = cartDAO.findByIdAndUserId(cartId, userId);
        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, updated);
    }

    @Override
    protected void doDelete(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        String pathInfo = req.getPathInfo();
        if (pathInfo == null || "/".equals(pathInfo)) {
            int removedCount = cartDAO.clearByUserId(userId);
            Map<String, Object> payload = new LinkedHashMap<>();
            payload.put("message", "Cart cleared");
            payload.put("removedCount", removedCount);
            JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, payload);
            return;
        }

        Integer cartId = ServletUtil.parsePathId(pathInfo);
        if (cartId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid cart item ID is required");
            return;
        }

        if (!cartDAO.deleteByIdAndUserId(cartId, userId)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Cart item not found");
            return;
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK,
                Collections.singletonMap("message", "Cart item removed"));
    }
}
