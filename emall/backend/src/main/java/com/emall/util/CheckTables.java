package com.emall.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class CheckTables {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:./data/emall-dev.sqlite";

        try (Connection conn = DriverManager.getConnection(url);
             Statement stmt = conn.createStatement()) {

            System.out.println("=== TABLE SCHEMAS ===\n");

            // Check business_spaces columns
            System.out.println("business_spaces columns:");
            ResultSet rs = stmt.executeQuery("PRAGMA table_info(business_spaces)");
            while (rs.next()) {
                System.out.println("  " + rs.getString("name") + " (" + rs.getString("type") + ")");
            }
            rs.close();

            System.out.println("\nspace_types columns:");
            rs = stmt.executeQuery("PRAGMA table_info(space_types)");
            while (rs.next()) {
                System.out.println("  " + rs.getString("name") + " (" + rs.getString("type") + ")");
            }
            rs.close();

            System.out.println("\nbookings columns:");
            rs = stmt.executeQuery("PRAGMA table_info(bookings)");
            while (rs.next()) {
                System.out.println("  " + rs.getString("name") + " (" + rs.getString("type") + ")");
            }
            rs.close();

            System.out.println("\ncomplaints columns:");
            rs = stmt.executeQuery("PRAGMA table_info(complaints)");
            while (rs.next()) {
                System.out.println("  " + rs.getString("name") + " (" + rs.getString("type") + ")");
            }
            rs.close();

            System.out.println("\nCheck complete!");

        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
