package com.emall.modules.complaint.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateComplaintRequest(
    @NotNull(message = "Organization is required")
    Long organizationId,

    @NotNull(message = "Reported by user is required")
    Long reportedById,

    @NotBlank(message = "Title is required")
    @Size(max = 160, message = "Title must not exceed 160 characters")
    String title,

    @NotBlank(message = "Description is required")
    @Size(max = 1000, message = "Description must not exceed 1000 characters")
    String description,

    String status // OPEN, IN_PROGRESS, RESOLVED, CLOSED
) {}
