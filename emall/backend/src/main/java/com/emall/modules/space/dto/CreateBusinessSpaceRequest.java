package com.emall.modules.space.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record CreateBusinessSpaceRequest(
    @NotBlank(message = "Space name is required")
    String name,

    @NotNull(message = "Space type is required")
    Long spaceTypeId,

    @NotNull(message = "Organization is required")
    Long organizationId,

    @Positive(message = "Floor area must be positive")
    Double floorAreaSqft,

    String status // AVAILABLE, OCCUPIED, MAINTENANCE
) {}
