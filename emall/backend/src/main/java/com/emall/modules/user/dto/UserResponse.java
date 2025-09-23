package com.emall.modules.user.dto;

import com.emall.modules.user.entity.Role;
import com.emall.modules.user.entity.User;

import java.util.Set;

public record UserResponse(
    Long id,
    String firstName,
    String lastName,
    String email,
    String phoneNumber,
    User.Status status,
    Set<Role.Code> roles,
    Long organizationId,
    String organizationName
) {}
