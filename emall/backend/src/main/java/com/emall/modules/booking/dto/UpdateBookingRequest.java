package com.emall.modules.booking.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record UpdateBookingRequest(
    Long businessSpaceId,
    Long userId,
    LocalDate startDate,
    LocalDate endDate,
    String status,
    BigDecimal totalAmount
) {}
