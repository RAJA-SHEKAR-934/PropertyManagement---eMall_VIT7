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
                userInfo.put("roles", user.getUserRoles().stream().map(userRole -> userRole.getRole().getCode().toString()).toList());
                userInfo.put("organizationName", user.getOrganization() != null ? user.getOrganization().getName() : null);
                return userInfo;
            }).toList());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            response.put("status", "ERROR");
            response.put("message", "Failed to list users: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500).body(response);
        }
    }

    @PostMapping("/fix-passwords")
    @Transactional
    public ResponseEntity<Map<String, Object>> fixPasswords() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Fix admin password
            var adminUser = userRepository.findByEmail("admin@emall.local");
            if (adminUser.isPresent()) {
                User admin = adminUser.get();
                admin.setPasswordHash(passwordEncoder.encode("Admin@123"));
                userRepository.save(admin);
                response.put("admin", "Password fixed for admin@emall.local");
            }
            
            // Fix test user passwords
            String[] testEmails = {"test1@gmail.com", "test2@gmail.com", "test3@gmail.com"};
            int fixedCount = 0;
            
            for (String email : testEmails) {
                var testUser = userRepository.findByEmail(email);
                if (testUser.isPresent()) {
                    User user = testUser.get();
                    user.setPasswordHash(passwordEncoder.encode("Test@123"));
                    userRepository.save(user);
                    fixedCount++;
                }
            }
            
            response.put("status", "SUCCESS");
            response.put("message", "Passwords fixed successfully");
            response.put("testUsersFixed", fixedCount);
            response.put("credentials", Map.of(
                "admin", "admin@emall.local / Admin@123",
                "testUsers", "test1@gmail.com, test2@gmail.com, test3@gmail.com / Test@123"
            ));
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            response.put("status", "ERROR");
            response.put("message", "Failed to fix passwords: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/current-user-authorities")
    public ResponseEntity<Map<String, Object>> getCurrentUserAuthorities() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            var authentication = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
            if (authentication != null && authentication.isAuthenticated()) {
                response.put("username", authentication.getName());
                response.put("authorities", authentication.getAuthorities().stream()
                    .map(auth -> auth.getAuthority())
                    .toList());
                response.put("authenticated", true);
            } else {
                response.put("authenticated", false);
                response.put("message", "No authentication found");
            }
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            response.put("status", "ERROR");
            response.put("message", "Failed to get authorities: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500).body(response);
        }
    }
}