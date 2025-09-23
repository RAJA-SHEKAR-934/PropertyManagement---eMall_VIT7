package com.emall.modules.org.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record OrganizationRequest(
    @NotBlank String name,
    @NotBlank String code,
    String description,
    @Email String contactEmail,
    String contactPhone,
    String website,
    @Valid AddressRequest address
) {}
