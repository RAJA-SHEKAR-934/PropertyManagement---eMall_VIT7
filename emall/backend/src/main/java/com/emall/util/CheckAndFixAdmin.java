package com.emall.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

public class CheckAndFixAdmin {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:./data/emall-dev.sqlite";

        try (Connection conn = DriverManager.getConnection(url)) {
            System.out.println("Checking admin user...\n");

            // Check existing users
            String checkUsers = "SELECT id, email, first_name, last_name, status FROM users";
            try (Statement stmt = conn.createStatement();
                 ResultSet rs = stmt.executeQuery(checkUsers)) {
                System.out.println("Current users:");
                while (rs.next()) {
                    System.out.printf("  ID: %d, Email: %s, Name: %s %s, Status: %s%n",
                        rs.getLong("id"),
                        rs.getString("email"),
                        rs.getString("first_name"),
                        rs.getString("last_name"),
                        rs.getString("status"));
                }
                System.out.println();
            }

            // Check for admin@emall.local (exact case)
            String checkAdmin = "SELECT id FROM users WHERE email = 'admin@emall.local'";
            try (Statement stmt = conn.createStatement();
                 ResultSet rs = stmt.executeQuery(checkAdmin)) {
                if (rs.next()) {
                    System.out.println("✓ admin@emall.local exists (ID: " + rs.getLong("id") + ")");
                } else {
                    System.out.println("✗ admin@emall.local NOT found");
                }
            }

            // Check roles assigned
            String checkRoles = "SELECT u.email, r.code FROM users u " +
                               "JOIN user_roles ur ON u.id = ur.user_id " +
                               "JOIN roles r ON ur.role_id = r.id " +
                               "WHERE u.email LIKE '%admin%'";
            try (Statement stmt = conn.createStatement();
                 ResultSet rs = stmt.executeQuery(checkRoles)) {
                System.out.println("\nAdmin roles:");
                while (rs.next()) {
                    System.out.printf("  Email: %s, Role: %s%n",
                        rs.getString("email"),
                        rs.getString("code"));
                }
            }

            System.out.println("\n✓ Check complete");

        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
