package com.emall.modules.org.dto;

public record OrganizationResponse(
    Long id,
    String name,
    String code,
    String description,
    String contactEmail,
    String contactPhone,
    String website,
    AddressResponse address
) {}
