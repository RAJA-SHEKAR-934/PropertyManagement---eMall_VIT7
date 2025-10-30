package com.emall.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class AddAdminUser {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:./data/emall-dev.sqlite";
        String passwordHash = "$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq";

        try (Connection conn = DriverManager.getConnection(url)) {
            System.out.println("Connected to database");

            // Insert admin user
            String insertUser = "INSERT OR IGNORE INTO users (first_name, last_name, email, password_hash, status) " +
                               "VALUES (?, ?, ?, ?, ?)";
            try (PreparedStatement pstmt = conn.prepareStatement(insertUser)) {
                pstmt.setString(1, "System");
                pstmt.setString(2, "Admin");
                pstmt.setString(3, "admin@emall.local");
                pstmt.setString(4, passwordHash);
                pstmt.setString(5, "ACTIVE");
                pstmt.executeUpdate();
                System.out.println("✓ Admin user inserted");
            }

            // Get user ID
            Long userId = null;
            String getUserId = "SELECT id FROM users WHERE email = 'admin@emall.local'";
            try (Statement stmt = conn.createStatement();
                 ResultSet rs = stmt.executeQuery(getUserId)) {
                if (rs.next()) {
                    userId = rs.getLong("id");
                    System.out.println("✓ User ID: " + userId);
                }
            }

            // Get ADMIN role ID
            Long roleId = null;
            String getRoleId = "SELECT id FROM roles WHERE code = 'ADMIN'";
            try (Statement stmt = conn.createStatement();
                 ResultSet rs = stmt.executeQuery(getRoleId)) {
                if (rs.next()) {
                    roleId = rs.getLong("id");
                    System.out.println("✓ Role ID: " + roleId);
                }
            }

            // Assign role
            if (userId != null && roleId != null) {
                String insertRole = "INSERT OR IGNORE INTO user_roles (user_id, role_id) VALUES (?, ?)";
                try (PreparedStatement pstmt = conn.prepareStatement(insertRole)) {
                    pstmt.setLong(1, userId);
                    pstmt.setLong(2, roleId);
                    pstmt.executeUpdate();
                    System.out.println("✓ ADMIN role assigned");
                }
            }

            System.out.println("\n✓ Success! Admin user is ready:");
            System.out.println("  Email: admin@emall.local");
            System.out.println("  Password: test123");

        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
