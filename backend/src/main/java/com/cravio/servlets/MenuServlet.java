package com.cravio.servlets;

import java.io.IOException;

import com.cravio.dao.MenuItemDAO;
import com.cravio.dao.impl.MenuItemDAOImpl;
import com.cravio.model.MenuItem;
import com.cravio.util.JsonUtil;
import com.cravio.util.ServletUtil;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/menu/*")
public class MenuServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;

    private final MenuItemDAO menuItemDAO = new MenuItemDAOImpl();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        Integer menuItemId = ServletUtil.parsePathId(req.getPathInfo());
        if (menuItemId == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Valid menu item ID is required");
            return;
        }

        MenuItem item = menuItemDAO.findById(menuItemId);
        if (item == null) {
            JsonUtil.sendError(resp, HttpServletResponse.SC_NOT_FOUND, "Menu item not found");
            return;
        }

        JsonUtil.sendJson(resp, HttpServletResponse.SC_OK, item);
    }
}
