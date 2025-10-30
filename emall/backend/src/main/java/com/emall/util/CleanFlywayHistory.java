package com.emall.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class CleanFlywayHistory {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:./data/emall-dev.sqlite";

        try (Connection conn = DriverManager.getConnection(url);
             Statement stmt = conn.createStatement()) {

            System.out.println("Cleaning Flyway history table...\n");

            // Remove the failed V7 migration record
            stmt.executeUpdate("DELETE FROM flyway_schema_history WHERE version = '7'");
            System.out.println("Removed V7 migration record");

            System.out.println("\nFlyway history cleaned. Application can now start.");

        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
