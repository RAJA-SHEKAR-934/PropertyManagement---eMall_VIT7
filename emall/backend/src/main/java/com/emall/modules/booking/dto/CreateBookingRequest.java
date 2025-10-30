package com.emall.modules.booking.dto;

import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.time.LocalDate;

public record CreateBookingRequest(
    @NotNull(message = "Business space is required")
    Long businessSpaceId,

    @NotNull(message = "User is required")
    Long userId,

    @NotNull(message = "Start date is required")
    LocalDate startDate,

    @NotNull(message = "End date is required")
    LocalDate endDate,

    String status, // DRAFT, CONFIRMED, CANCELLED, COMPLETED

    BigDecimal totalAmount
) {}
