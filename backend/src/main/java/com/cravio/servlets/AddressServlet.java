package com.cravio.servlets;

import java.io.IOException;
import java.util.Collections;
import java.util.List;

import com.cravio.dao.AddressDAO;
import com.cravio.dao.impl.AddressDAOImpl;
import com.cravio.model.Address;
import com.cravio.util.JsonUtil;
import com.cravio.util.ServletUtil;
import com.google.gson.JsonObject;
import com.google.gson.JsonSyntaxException;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/addresses/*")
public class AddressServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;

    private final AddressDAO addressDAO = new AddressDAOImpl();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        String pathInfo = req.getPathInfo();
        if (pathInfo == null || "/".equals(pathInfo)) {
            List<Address> addresses = addressDAO.findByUserId(userId);
            JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, addresses);
            return;
        }

        Integer addressId = ServletUtil.parsePathId(pathInfo);
        if (addressId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid address ID");
            return;
        }

        Address address = addressDAO.findByIdAndUserId(addressId, userId);
        if (address == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Address not found");
            return;
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, address);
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

        String addressLine = ServletUtil.getString(body, "addressLine", "address_line");
        String city = ServletUtil.getString(body, "city");
        String pincode = ServletUtil.getString(body, "pincode");
        boolean isDefault = ServletUtil.getBoolean(body, false, "isDefault", "is_default", "default");

        if (isBlank(addressLine) || isBlank(city) || isBlank(pincode)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST,
                    "addressLine, city, and pincode are required");
            return;
        }

        Address address = new Address(userId, addressLine.trim(), city.trim(), pincode.trim(), isDefault);
        Address saved = addressDAO.save(address);
        JsonUtil.sendJson(resp, HttpServletResponse.SC_CREATED, saved);
    }

    @Override
    protected void doPut(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        Integer addressId = ServletUtil.parsePathId(req.getPathInfo());
        if (addressId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid address ID is required");
            return;
        }

        JsonObject body;
        try {
            body = JsonUtil.readJsonObject(req);
        } catch (JsonSyntaxException e) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Invalid JSON payload");
            return;
        }

        String addressLine = ServletUtil.getString(body, "addressLine", "address_line");
        String city = ServletUtil.getString(body, "city");
        String pincode = ServletUtil.getString(body, "pincode");
        boolean isDefault = ServletUtil.getBoolean(body, false, "isDefault", "is_default", "default");

        if (isBlank(addressLine) || isBlank(city) || isBlank(pincode)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST,
                    "addressLine, city, and pincode are required");
            return;
        }

        Address toUpdate = new Address(userId, addressLine.trim(), city.trim(), pincode.trim(), isDefault);
        toUpdate.setId(addressId);

        if (!addressDAO.update(toUpdate)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Address not found");
            return;
        }

        Address updated = addressDAO.findByIdAndUserId(addressId, userId);
        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, updated);
    }

    @Override
    protected void doDelete(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer userId = ServletUtil.getLoggedInUserId(req);
        if (userId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        Integer addressId = ServletUtil.parsePathId(req.getPathInfo());
        if (addressId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid address ID is required");
            return;
        }

        if (!addressDAO.deleteByIdAndUserId(addressId, userId)) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Address not found");
            return;
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK,
                Collections.singletonMap("message", "Address deleted"));
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
