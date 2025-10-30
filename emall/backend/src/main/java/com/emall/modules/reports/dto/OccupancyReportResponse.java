package com.emall.modules.reports.dto;

import java.time.LocalDate;
import java.util.List;

public record OccupancyReportResponse(
    String id,
    String title,
    String type,
    LocalDate startDate,
    LocalDate endDate,
    List<OccupancyData> occupancyData,
    Double averageOccupancyRate,
    Integer totalSpaces,
    Integer occupiedSpaces,
    ReportSummary summary
) {
    public record OccupancyData(
        Long spaceId,
        String spaceName,
        Integer totalDays,
        Integer occupiedDays,
        Double occupancyRate,
        Double revenue
    ) {}
}
