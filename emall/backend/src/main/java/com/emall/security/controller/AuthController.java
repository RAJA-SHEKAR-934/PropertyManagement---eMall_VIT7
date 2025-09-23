package com.emall.security.controller;

import com.emall.common.api.ApiResponse;
import com.emall.common.exception.ApiException;
import com.emall.modules.user.dto.CreateUserRequest;
import com.emall.modules.user.dto.UserResponse;
import com.emall.modules.user.entity.Role;
import com.emall.modules.user.service.UserService;
import com.emall.security.domain.AuthProperties;
import com.emall.security.dto.LoginRequest;
import com.emall.security.dto.LoginResponse;
import com.emall.security.dto.RegisterRequest;
import com.emall.security.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Set;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final AuthProperties authProperties;
    private final UserService userService;

    public AuthController(AuthService authService, AuthProperties authProperties, UserService userService) {
        this.authService = authService;
        this.authProperties = authProperties;
        this.userService = userService;
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@Valid @RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.ok(response));
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<?>> register(@Valid @RequestBody RegisterRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        boolean isAdmin = authentication != null && authentication.isAuthenticated()
            && authentication.getAuthorities().stream()
            .map(GrantedAuthority::getAuthority)
            .anyMatch(authority -> authority.equals("ROLE_ADMIN"));

        if (authProperties.isAllowSelfRegister()) {
            if (!request.roles().equals(Set.of(Role.Code.SPACE_OWNER))) {
                throw new ApiException("Self registration allowed only for space owners");
            }
            UserResponse response = authService.register(request);
            return ResponseEntity.ok(ApiResponse.ok(response, "Registration successful"));
        }

        if (!isAdmin) {
            throw new AccessDeniedException("Registration is disabled");
        }

        CreateUserRequest createUserRequest = new CreateUserRequest(
            request.firstName(),
            request.lastName(),
            request.email(),
            request.password(),
            request.phoneNumber(),
            request.roles(),
            request.organizationId()
        );
        UserResponse response = userService.createUser(createUserRequest);
        return ResponseEntity.ok(ApiResponse.ok(response, "User registered"));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<?>> me() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new AccessDeniedException("Unauthorized");
        }
        String email = authentication.getName();
        return ResponseEntity.ok(ApiResponse.ok(authService.currentUserProfile(email)));
    }
}
