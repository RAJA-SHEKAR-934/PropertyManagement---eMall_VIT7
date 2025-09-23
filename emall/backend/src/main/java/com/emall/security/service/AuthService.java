package com.emall.security.service;

import com.emall.modules.user.dto.CreateUserRequest;
import com.emall.modules.user.dto.UserResponse;
import com.emall.security.domain.AuthProperties;
import com.emall.security.dto.LoginRequest;
import com.emall.security.dto.LoginResponse;
import com.emall.security.dto.RegisterRequest;
import com.emall.security.jwt.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final com.emall.modules.user.service.UserService userService;
    private final AuthProperties authProperties;

    public AuthService(AuthenticationManager authenticationManager,
                       JwtService jwtService,
                       com.emall.modules.user.service.UserService userService,
                       AuthProperties authProperties) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userService = userService;
        this.authProperties = authProperties;
    }

    public LoginResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.email().toLowerCase(), request.password())
        );
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String token = jwtService.generateToken(userDetails);
        long expiresIn = authProperties.getJwtExpMinutes() * 60L;
        return new LoginResponse(token, expiresIn);
    }

    public UserResponse register(RegisterRequest request) {\n        CreateUserRequest createUserRequest = new CreateUserRequest(
            request.firstName(),
            request.lastName(),
            request.email(),
            request.password(),
            request.phoneNumber(),
            request.roles(),
            request.organizationId()
        );
        return userService.createUser(createUserRequest);
    }

    public UserResponse currentUserProfile(String email) {
        return userService.mapToResponse(userService.getByEmail(email));
    }
}




