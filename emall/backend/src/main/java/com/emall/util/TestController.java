package com.emall.util;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;

import com.emall.modules.user.entity.User;
import com.emall.modules.user.entity.Role;
import com.emall.modules.user.repository.UserRepository;
import com.emall.modules.user.repository.RoleRepository;

import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/test")
public class TestController {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public TestController(UserRepository userRepository, 
                         RoleRepository roleRepository,
                         PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "OK");
        response.put("message", "Test controller is working");
        response.put("timestamp", System.currentTimeMillis());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/create-admin")
    @Transactional
    public ResponseEntity<Map<String, Object>> createAdmin() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Check if admin already exists
            if (userRepository.findByEmail("admin@emall.local").isPresent()) {
                response.put("status", "EXISTS");
                response.put("message", "Admin user already exists");
                return ResponseEntity.ok(response);
            }

            // Create admin user
            User adminUser = new User();
            adminUser.setFirstName("System");
            adminUser.setLastName("Admin");
            adminUser.setEmail("admin@emall.local");
            adminUser.setPasswordHash(passwordEncoder.encode("Admin@123"));
            adminUser.setStatus(User.Status.ACTIVE);
            
            User savedUser = userRepository.save(adminUser);
            
            // Assign ADMIN role
            Role adminRole = roleRepository.findByCode(Role.Code.ADMIN)
                .orElseThrow(() -> new RuntimeException("ADMIN role not found"));
            
            savedUser.addRole(adminRole);
            userRepository.save(savedUser);
            
            response.put("status", "CREATED");
            response.put("message", "Admin user created successfully");
            response.put("email", "admin@emall.local");
            response.put("password", "Admin@123");
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            response.put("status", "ERROR");
            response.put("message", "Failed to create admin user: " + e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/users")
    public ResponseEntity<Map<String, Object>> listUsers() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            var users = userRepository.findAll();
            response.put("status", "OK");
            response.put("count", users.size());
            response.put("users", users.stream().map(user -> {
                Map<String, Object> userInfo = new HashMap<>();
                userInfo.put("id", user.getId());
                userInfo.put("email", user.getEmail());
                userInfo.put("firstName", user.getFirstName());
                userInfo.put("lastName", user.getLastName());
                userInfo.put("status", user.getStatus());
                userInfo.put("roles", user.getUserRoles().stream().map(userRole -> userRole.getRole().getCode()).toList());
                return userInfo;
            }).toList());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            response.put("status", "ERROR");
            response.put("message", "Failed to list users: " + e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }
}