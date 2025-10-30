package com.emall.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class CheckDatabase {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:./data/emall-dev.sqlite";

        try (Connection conn = DriverManager.getConnection(url);
             Statement stmt = conn.createStatement()) {

            System.out.println("=== DATABASE CHECK ===\n");

            // Check spaces
            ResultSet rs = stmt.executeQuery("SELECT COUNT(*) as count FROM business_spaces");
            if (rs.next()) {
                System.out.println("Total Spaces: " + rs.getInt("count"));
            }
            rs.close();

            // Check organizations
            rs = stmt.executeQuery("SELECT COUNT(*) as count FROM organizations");
            if (rs.next()) {
                System.out.println("Total Organizations: " + rs.getInt("count"));
            }
            rs.close();

            // Check bookings
            rs = stmt.executeQuery("SELECT COUNT(*) as count FROM bookings");
            if (rs.next()) {
                System.out.println("Total Bookings: " + rs.getInt("count"));
            }
            rs.close();

            // Check complaints
            rs = stmt.executeQuery("SELECT COUNT(*) as count FROM complaints");
            if (rs.next()) {
                System.out.println("Total Complaints: " + rs.getInt("count"));
            }
            rs.close();

            System.out.println("\n=== SAMPLE SPACES ===");
            rs = stmt.executeQuery("SELECT id, name, status FROM business_spaces LIMIT 3");
            while (rs.next()) {
                System.out.println("ID: " + rs.getInt("id") +
                                 ", Name: " + rs.getString("name") +
                                 ", Status: " + rs.getString("status"));
            }
            rs.close();

            System.out.println("\n=== SAMPLE ORGANIZATIONS ===");
            rs = stmt.executeQuery("SELECT id, name FROM organizations LIMIT 3");
            while (rs.next()) {
                System.out.println("ID: " + rs.getInt("id") +
                                 ", Name: " + rs.getString("name"));
            }
            rs.close();

            System.out.println("\nDatabase check complete!");

        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
