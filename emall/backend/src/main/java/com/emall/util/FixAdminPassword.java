package com.emall.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class FixAdminPassword {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:./data/emall-dev.sqlite";
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        // Generate correct password hash for "test123"
        String password = "test123";
        String correctHash = encoder.encode(password);

        System.out.println("Fixing admin password...");
        System.out.println("Password: " + password);
        System.out.println("New hash: " + correctHash);
        System.out.println();

        try (Connection conn = DriverManager.getConnection(url)) {
            // Update admin user password
            String updateSql = "UPDATE users SET password_hash = ? WHERE email = 'admin@emall.local'";
            try (PreparedStatement pstmt = conn.prepareStatement(updateSql)) {
                pstmt.setString(1, correctHash);
                int updated = pstmt.executeUpdate();

                if (updated > 0) {
                    System.out.println("✓ Admin password updated successfully!");
                    System.out.println();
                    System.out.println("You can now login with:");
                    System.out.println("  Email: admin@emall.local");
                    System.out.println("  Password: test123");
                } else {
                    System.out.println("✗ Failed to update password");
                }
            }

            // Also update all other test users
            String updateAllSql = "UPDATE users SET password_hash = ? WHERE password_hash LIKE '$2b%'";
            try (PreparedStatement pstmt = conn.prepareStatement(updateAllSql)) {
                pstmt.setString(1, correctHash);
                int updated = pstmt.executeUpdate();
                System.out.println("✓ Updated " + updated + " user(s) with correct password hash");
            }

        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
