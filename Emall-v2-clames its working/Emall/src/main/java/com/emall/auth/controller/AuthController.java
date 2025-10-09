package com.emall.auth.controller;

import com.emall.auth.entity.User;
import com.emall.auth.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {
    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> userMap) {
        String username = userMap.get("username");
        String password = userMap.get("password");
        User user = userService.registerUser(username, password, "USER");
        return ResponseEntity.ok(user);
    }

    // Login and JWT logic will be added after SecurityConfig and JWT utilities are implemented
}
