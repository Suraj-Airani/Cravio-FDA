package com.cravio.servlets;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Duration;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Map;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

import com.cravio.dao.OrderDAO;
import com.cravio.dao.PaymentDAO;
import com.cravio.dao.impl.OrderDAOImpl;
import com.cravio.dao.impl.PaymentDAOImpl;
import com.cravio.model.Order;
import com.cravio.model.Payment;
import com.cravio.util.EnvUtil;
import com.cravio.util.JsonUtil;
import com.cravio.util.ServletUtil;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.google.gson.JsonSyntaxException;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/payments/*")
public class PaymentServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;
    private static final String RAZORPAY_ORDERS_URL = "https://api.razorpay.com/v1/orders";
    private static final HttpClient HTTP_CLIENT = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    private final OrderDAO orderDAO = new OrderDAOImpl();
    private final PaymentDAO paymentDAO = new PaymentDAOImpl();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        String pathInfo = req.getPathInfo();
        if ("/create".equals(pathInfo)) {
            handleCreatePayment(req, resp, userId);
        } else if ("/verify".equals(pathInfo)) {
            handleVerifyPayment(req, resp, userId);
        } else {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Endpoint not found");
        }
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        Integer orderId = ServletUtil.parsePathId(req.getPathInfo());
        if (orderId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid order ID is required");
            return;
        }

        Order order = orderDAO.findByIdAndUserId(orderId, userId);
        if (order == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Order not found");
            return;
        }

        Payment payment = paymentDAO.findByOrderId(orderId);
        if (payment == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Payment record not found");
            return;
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, payment);
    }

    private void handleCreatePayment(HttpServletRequest req, HttpServletResponse resp, int userId)
            throws IOException {
        JsonObject body;
        try {
            body = JsonUtil.readJsonObject(req);
        } catch (JsonSyntaxException e) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid JSON payload");
            return;
        }

        Integer orderId = ServletUtil.getInt(body, "orderId", "order_id");
        if (orderId == null || orderId <= 0) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid orderId is required");
            return;
        }

        Order order = orderDAO.findByIdAndUserId(orderId, userId);
        if (order == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Order not found");
            return;
        }
        if (order.getStatus() != Order.Status.PENDING) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_CONFLICT,
                    "Order is not awaiting payment (current status: " + order.getStatus() + ")");
            return;
        }

        Payment existing = paymentDAO.findByOrderId(orderId);
        if (existing != null && existing.getStatus() == Payment.Status.SUCCESS) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_CONFLICT, "Order is already paid");
            return;
        }

        String keyId = EnvUtil.get("RAZORPAY_KEY_ID");
        String keySecret = EnvUtil.get("RAZORPAY_KEY_SECRET");
        if (keyId == null || keyId.isEmpty() || keySecret == null || keySecret.isEmpty()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_INTERNAL_SERVER_ERROR,
                    "Razorpay credentials (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) are not configured");
            return;
        }

        long amountInPaise = order.getTotalAmount()
                .multiply(BigDecimal.valueOf(100))
                .setScale(0, RoundingMode.HALF_UP)
                .longValueExact();

        String razorpayOrderId;
        try {
            razorpayOrderId = createRazorpayOrder(orderId, amountInPaise, keyId, keySecret);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_GATEWAY, "Razorpay request interrupted");
            return;
        } catch (IllegalStateException e) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_GATEWAY, e.getMessage());
            return;
        }

        Payment payment;
        if (existing == null) {
            payment = paymentDAO.save(new Payment(orderId, order.getTotalAmount(), Payment.Status.CREATED));
        } else {
            if (existing.getStatus() != Payment.Status.CREATED) {
                paymentDAO.updateStatusByOrderId(orderId, Payment.Status.CREATED);
                existing.setStatus(Payment.Status.CREATED);
            }
            payment = existing;
        }

        Map<String, Object> responsePayload = new LinkedHashMap<>();
        responsePayload.put("paymentId", payment.getId());
        responsePayload.put("orderId", orderId);
        responsePayload.put("amount", order.getTotalAmount());
        responsePayload.put("amountInPaise", amountInPaise);
        responsePayload.put("currency", "INR");
        responsePayload.put("razorpayOrderId", razorpayOrderId);
        responsePayload.put("keyId", keyId);
        responsePayload.put("status", payment.getStatus());

        JsonUtil.sendJson(resp, HttpServletResponse.SC_CREATED, responsePayload);
    }

    private void handleVerifyPayment(HttpServletRequest req, HttpServletResponse resp, int userId)
            throws IOException {
        JsonObject body;
        try {
            body = JsonUtil.readJsonObject(req);
        } catch (JsonSyntaxException e) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid JSON payload");
            return;
        }

        Integer orderId = ServletUtil.getInt(body, "orderId", "order_id");
        String razorpayOrderId = ServletUtil.getString(body, "razorpayOrderId", "razorpay_order_id");
        String razorpayPaymentId = ServletUtil.getString(body, "razorpayPaymentId", "razorpay_payment_id");
        String razorpaySignature = ServletUtil.getString(body, "razorpaySignature", "razorpay_signature");

        if (orderId == null || orderId <= 0
                || isBlank(razorpayOrderId)
                || isBlank(razorpayPaymentId)
                || isBlank(razorpaySignature)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST,
                    "orderId, razorpayOrderId, razorpayPaymentId, and razorpaySignature are required");
            return;
        }

        Order order = orderDAO.findByIdAndUserId(orderId, userId);
        if (order == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Order not found");
            return;
        }

        String keySecret = EnvUtil.get("RAZORPAY_KEY_SECRET");
        if (keySecret == null || keySecret.isEmpty()) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_INTERNAL_SERVER_ERROR,
                    "Razorpay secret key is not configured");
            return;
        }

        String payload = razorpayOrderId.trim() + "|" + razorpayPaymentId.trim();
        String expectedSignature = hmacSha256Hex(payload, keySecret);
        boolean valid = MessageDigest.isEqual(
                expectedSignature.getBytes(StandardCharsets.UTF_8),
                razorpaySignature.trim().toLowerCase().getBytes(StandardCharsets.UTF_8));

        if (!valid) {
            paymentDAO.updateStatusByOrderId(orderId, Payment.Status.FAILED);
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST,
                    "Payment signature verification failed");
            return;
        }

        boolean updated = paymentDAO.updatePaymentAndOrderStatus(
                orderId, Payment.Status.SUCCESS, Order.Status.CONFIRMED);
        if (!updated) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Payment record not found");
            return;
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("verified", true);
        result.put("orderId", orderId);
        result.put("paymentStatus", Payment.Status.SUCCESS);
        result.put("orderStatus", Order.Status.CONFIRMED);
        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, result);
    }

    private String createRazorpayOrder(int orderId, long amountInPaise, String keyId, String keySecret)
            throws IOException, InterruptedException {
        JsonObject requestJson = new JsonObject();
        requestJson.addProperty("amount", amountInPaise);
        requestJson.addProperty("currency", "INR");
        requestJson.addProperty("receipt", "order_" + orderId);

        String auth = Base64.getEncoder().encodeToString(
                (keyId + ":" + keySecret).getBytes(StandardCharsets.UTF_8));

        HttpRequest httpRequest = HttpRequest.newBuilder()
                .uri(URI.create(RAZORPAY_ORDERS_URL))
                .timeout(Duration.ofSeconds(15))
                .header("Authorization", "Basic " + auth)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestJson.toString(), StandardCharsets.UTF_8))
                .build();

        HttpResponse<String> response = HTTP_CLIENT.send(httpRequest, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() < 200 || response.statusCode() >= 300) {
            throw new IllegalStateException(
                    "Razorpay order creation failed (HTTP " + response.statusCode() + ")");
        }

        JsonObject responseJson = JsonParser.parseString(response.body()).getAsJsonObject();
        return responseJson.get("id").getAsString();
    }

    private String hmacSha256Hex(String data, String secret) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] raw = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder(raw.length * 2);
            for (byte b : raw) {
                hex.append(Character.forDigit((b >> 4) & 0xF, 16));
                hex.append(Character.forDigit(b & 0xF, 16));
            }
            return hex.toString();
        } catch (NoSuchAlgorithmException | InvalidKeyException e) {
            throw new IllegalStateException("HMAC-SHA256 verification error", e);
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
