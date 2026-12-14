package com.cravio.filter;

import java.io.IOException;

import com.cravio.util.JsonUtil;
import com.cravio.util.ServletUtil;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class AuthFilter implements Filter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String method = req.getMethod();
        if ("OPTIONS".equalsIgnoreCase(method)) {
            chain.doFilter(request, response);
            return;
        }

        String contextPath = req.getContextPath();
        String uri = req.getRequestURI();
        String path = uri.substring(contextPath.length());
        int semicolon = path.indexOf(';');
        if (semicolon >= 0) {
            path = path.substring(0, semicolon);
        }

        if (isPublicEndpoint(method, path)) {
            chain.doFilter(request, response);
            return;
        }

        if (ServletUtil.getLoggedInUserId(req) == null) {
            JsonUtil.sendError(res, HttpServletResponse.SC_UNAUTHORIZED, "Authentication required");
            return;
        }

        chain.doFilter(request, response);
    }

    private boolean isPublicEndpoint(String method, String path) {
        if ("POST".equalsIgnoreCase(method)) {
            return "/api/auth/register".equals(path) || "/api/auth/login".equals(path);
        }
        if ("GET".equalsIgnoreCase(method)) {
            return "/api/restaurants".equals(path)
                    || path.startsWith("/api/restaurants/")
                    || path.startsWith("/api/menu/");
        }
        return false;
    }
}
