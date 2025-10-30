package com.emall.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class TestPassword {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        String password = "test123";
        String storedHash = "$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq";

        System.out.println("Testing BCrypt password...");
        System.out.println("Password: " + password);
        System.out.println("Stored hash: " + storedHash);
        System.out.println();

        // Spring Security uses $2a, but the hash is $2b
        // Try to match
        boolean matches = encoder.matches(password, storedHash);
        System.out.println("Password matches: " + matches);

        if (!matches) {
            System.out.println("\n❌ PASSWORD MISMATCH!");
            System.out.println("The stored hash uses $2b$ but Spring Security BCrypt uses $2a$");
            System.out.println("\nGenerating new hash with Spring Security BCrypt...");
            String newHash = encoder.encode(password);
            System.out.println("New hash: " + newHash);
            System.out.println("\nTest with new hash:");
            System.out.println("Matches: " + encoder.matches(password, newHash));
        } else {
            System.out.println("\n✓ Password is correct!");
        }
    }
}
