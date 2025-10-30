package com.emall.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class FixTimestamps {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:./data/emall-dev.sqlite";

        try (Connection conn = DriverManager.getConnection(url);
             Statement stmt = conn.createStatement()) {

            System.out.println("Fixing timestamps in all tables...\n");

            // Set all timestamps to NULL for now (they're nullable)
            stmt.executeUpdate("UPDATE business_spaces SET created_at = NULL, updated_at = NULL");
            System.out.println("Fixed business_spaces");

            stmt.executeUpdate("UPDATE space_types SET created_at = NULL, updated_at = NULL");
            System.out.println("Fixed space_types");

            stmt.executeUpdate("UPDATE bookings SET created_at = NULL, updated_at = NULL");
            System.out.println("Fixed bookings");

            stmt.executeUpdate("UPDATE complaints SET created_at = NULL, updated_at = NULL");
            System.out.println("Fixed complaints");

            stmt.executeUpdate("UPDATE organizations SET created_at = NULL, updated_at = NULL");
            System.out.println("Fixed organizations");

            stmt.executeUpdate("UPDATE users SET created_at = NULL, updated_at = NULL");
            System.out.println("Fixed users");

            System.out.println("\nAll timestamps set to NULL. Application will manage them going forward.");

        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
