package com.emall.modules.space.dto;

import jakarta.validation.constraints.Positive;

public record UpdateBusinessSpaceRequest(
    String name,
    Long spaceTypeId,
    Long organizationId,

    @Positive(message = "Floor area must be positive")
    Double floorAreaSqft,

    String status // AVAILABLE, OCCUPIED, MAINTENANCE
) {}
