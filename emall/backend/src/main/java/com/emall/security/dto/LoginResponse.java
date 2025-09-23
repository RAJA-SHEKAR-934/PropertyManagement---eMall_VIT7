package com.emall.security.dto;

public record LoginResponse(String accessToken, long expiresIn) {
}
