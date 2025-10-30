package com.emall.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class CheckNullTimestamps {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:./data/emall-dev.sqlite";

        try (Connection conn = DriverManager.getConnection(url);
             Statement stmt = conn.createStatement()) {

            System.out.println("Checking for non-null timestamps...\n");

            ResultSet rs = stmt.executeQuery("SELECT id, name, created_at, updated_at FROM business_spaces LIMIT 3");
            System.out.println("business_spaces sample:");
            while (rs.next()) {
                System.out.println("  ID: " + rs.getInt("id") +
                                 ", Name: " + rs.getString("name") +
                                 ", created_at: " + rs.getString("created_at") +
                                 ", updated_at: " + rs.getString("updated_at"));
            }
            rs.close();

            System.out.println("\nDone!");

        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
