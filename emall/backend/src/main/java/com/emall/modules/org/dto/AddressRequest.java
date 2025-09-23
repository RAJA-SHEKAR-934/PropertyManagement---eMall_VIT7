package com.emall.modules.org.dto;

import jakarta.validation.constraints.NotBlank;

public record AddressRequest(
    @NotBlank String line1,
    String line2,
    String city,
    String state,
    String country,
    String postalCode
) {}
