package com.emall.modules.user.dto;

import com.emall.modules.user.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.Set;

public record CreateUserRequest(
    @NotBlank String firstName,
    @NotBlank String lastName,
    @Email @NotBlank String email,
    String password,
    String phoneNumber,
    @NotEmpty Set<Role.Code> roles,
    Long organizationId
) {}
