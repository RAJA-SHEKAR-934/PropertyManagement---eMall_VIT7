package com.emall.modules.booking.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record BookingResponse(
    Long id,
    Long businessSpaceId,
    String businessSpaceName,
    Long userId,
    String userName,
    LocalDate startDate,
    LocalDate endDate,
    String status,
    BigDecimal totalAmount
) {}
