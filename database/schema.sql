-- CREATE DATABASE cravio_db;
-- USE cravio_db;

CREATE TABLE users (
    id            INT          NOT NULL AUTO_INCREMENT,
    name          VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone         VARCHAR(20)  NULL,
    created_at    TIMESTAMP    NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_users_email (email)
);

CREATE TABLE restaurants (
    id           INT          NOT NULL AUTO_INCREMENT,
    name         VARCHAR(255) NOT NULL,
    cuisine_type VARCHAR(100) NULL,
    rating       DECIMAL(2,1) NULL DEFAULT 0.0,
    is_active    TINYINT(1)   NULL DEFAULT 1,
    created_at   TIMESTAMP    NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_restaurants_cuisine (cuisine_type)
);

CREATE TABLE addresses (
    id           INT          NOT NULL AUTO_INCREMENT,
    user_id      INT          NOT NULL,
    address_line VARCHAR(500) NOT NULL,
    city         VARCHAR(100) NOT NULL,
    pincode      VARCHAR(10)  NOT NULL,
    is_default   TINYINT(1)   NULL DEFAULT 0,
    created_at   TIMESTAMP    NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_addresses_user (user_id),
    CONSTRAINT fk_addresses_user FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE menu_items (
    id            INT           NOT NULL AUTO_INCREMENT,
    restaurant_id INT           NOT NULL,
    name          VARCHAR(255)  NOT NULL,
    price         DECIMAL(10,2) NOT NULL,
    is_veg        TINYINT(1)    NULL DEFAULT 1,
    is_available  TINYINT(1)    NULL DEFAULT 1,
    created_at    TIMESTAMP     NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_menu_items_restaurant (restaurant_id),
    CONSTRAINT fk_menu_items_restaurant FOREIGN KEY (restaurant_id) REFERENCES restaurants (id)
);

CREATE TABLE cart_items (
    id           INT       NOT NULL AUTO_INCREMENT,
    user_id      INT       NOT NULL,
    menu_item_id INT       NOT NULL,
    quantity     INT       NOT NULL DEFAULT 1,
    created_at   TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_cart_items_user (user_id),
    CONSTRAINT fk_cart_items_user FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE orders (
    id            INT           NOT NULL AUTO_INCREMENT,
    user_id       INT           NOT NULL,
    address_id    INT           NOT NULL,
    restaurant_id INT           NOT NULL,
    total_amount  DECIMAL(10,2) NOT NULL,
    status        ENUM('PENDING','CONFIRMED','PREPARING','OUT_FOR_DELIVERY','DELIVERED','FAILED','CANCELLED')
                                NOT NULL DEFAULT 'PENDING',
    created_at    TIMESTAMP     NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP     NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_orders_user (user_id),
    KEY idx_orders_status (status),
    CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE order_items (
    id             INT           NOT NULL AUTO_INCREMENT,
    order_id       INT           NOT NULL,
    menu_item_id   INT           NOT NULL,
    item_name      VARCHAR(255)  NOT NULL,
    quantity       INT           NOT NULL,
    price_at_order DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (id),
    KEY idx_order_items_order (order_id),
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders (id)
);

CREATE TABLE payments (
    id         INT           NOT NULL AUTO_INCREMENT,
    order_id   INT           NOT NULL,
    amount     DECIMAL(10,2) NOT NULL,
    status     ENUM('CREATED','SUCCESS','FAILED') NOT NULL DEFAULT 'CREATED',
    created_at TIMESTAMP     NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP     NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_payments_order (order_id),
    CONSTRAINT fk_payments_order FOREIGN KEY (order_id) REFERENCES orders (id)
);