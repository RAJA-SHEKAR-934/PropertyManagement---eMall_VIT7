package com.emall.modules.complaint.dto;

public record ComplaintResponse(
    Long id,
    Long organizationId,
    String organizationName,
    Long reportedById,
    String reportedByName,
    String title,
    String description,
    String status
) {}
