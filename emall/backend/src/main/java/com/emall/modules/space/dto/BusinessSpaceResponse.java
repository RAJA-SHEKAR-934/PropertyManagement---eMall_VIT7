package com.emall.modules.space.dto;

public record BusinessSpaceResponse(
    Long id,
    String name,
    Long spaceTypeId,
    String spaceTypeName,
    Long organizationId,
    String organizationName,
    Double floorAreaSqft,
    String status
) {}
