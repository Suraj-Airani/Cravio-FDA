package com.cravio.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import com.cravio.model.MenuItem;

public class CartResponse {

    public static class CartItemView {

        private int id;
        private int userId;
        private int menuItemId;
        private int quantity;
        private LocalDateTime createdAt;
        private MenuItem menuItem;
        private BigDecimal lineTotal;

        public CartItemView() {
        }

        public CartItemView(int id, int userId, int menuItemId, int quantity, LocalDateTime createdAt,
                MenuItem menuItem, BigDecimal lineTotal) {
            this.id = id;
            this.userId = userId;
            this.menuItemId = menuItemId;
            this.quantity = quantity;
            this.createdAt = createdAt;
            this.menuItem = menuItem;
            this.lineTotal = lineTotal;
        }

        public int getId() {
            return id;
        }

        public void setId(int id) {
            this.id = id;
        }

        public int getUserId() {
            return userId;
        }

        public void setUserId(int userId) {
            this.userId = userId;
        }

        public int getMenuItemId() {
            return menuItemId;
        }

        public void setMenuItemId(int menuItemId) {
            this.menuItemId = menuItemId;
        }

        public int getQuantity() {
            return quantity;
        }

        public void setQuantity(int quantity) {
            this.quantity = quantity;
        }

        public LocalDateTime getCreatedAt() {
            return createdAt;
        }

        public void setCreatedAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
        }

        public MenuItem getMenuItem() {
            return menuItem;
        }

        public void setMenuItem(MenuItem menuItem) {
            this.menuItem = menuItem;
        }

        public BigDecimal getLineTotal() {
            return lineTotal;
        }

        public void setLineTotal(BigDecimal lineTotal) {
            this.lineTotal = lineTotal;
        }
    }

    private List<CartItemView> items;
    private BigDecimal subtotal;

    public CartResponse() {
    }

    public CartResponse(List<CartItemView> items, BigDecimal subtotal) {
        this.items = items;
        this.subtotal = subtotal;
    }

    public List<CartItemView> getItems() {
        return items;
    }

    public void setItems(List<CartItemView> items) {
        this.items = items;
    }

    public BigDecimal getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(BigDecimal subtotal) {
        this.subtotal = subtotal;
    }
}
