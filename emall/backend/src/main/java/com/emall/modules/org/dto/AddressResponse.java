package com.emall.modules.org.dto;

public record AddressResponse(
    Long id,
    String line1,
    String line2,
    String city,
    String state,
    String country,
    String postalCode
) {}
