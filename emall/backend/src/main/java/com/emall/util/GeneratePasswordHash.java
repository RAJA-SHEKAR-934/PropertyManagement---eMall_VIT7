package com.emall.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class GeneratePasswordHash {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        String password = "test123";
        String hash = encoder.encode(password);

        System.out.println("===========================================");
        System.out.println("  Password Hash Generator");
        System.out.println("===========================================");
        System.out.println();
        System.out.println("Password: " + password);
        System.out.println("Hash: " + hash);
        System.out.println();
        System.out.println("Use this hash in migration files!");
        System.out.println("===========================================");
    }
}
