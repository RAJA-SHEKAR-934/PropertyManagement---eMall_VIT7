package com.emall.modules.complaint.dto;

import jakarta.validation.constraints.Size;

public record UpdateComplaintRequest(
    @Size(max = 160, message = "Title must not exceed 160 characters")
    String title,

    @Size(max = 1000, message = "Description must not exceed 1000 characters")
    String description,

    String status // OPEN, IN_PROGRESS, RESOLVED, CLOSED
) {}
