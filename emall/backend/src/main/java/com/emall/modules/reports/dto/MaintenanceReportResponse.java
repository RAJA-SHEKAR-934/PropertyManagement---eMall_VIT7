package com.emall.modules.reports.dto;

import java.time.LocalDate;
import java.util.List;

public record MaintenanceReportResponse(
    String id,
    String title,
    String type,
    LocalDate startDate,
    LocalDate endDate,
    List<MaintenanceData> maintenanceData,
    Integer totalMaintenanceRequests,
    Double totalMaintenanceCost,
    Double averageCompletionTime,
    ReportSummary summary
) {
    public record MaintenanceData(
        String maintenanceType,
        Integer count,
        Double totalCost,
        Double averageCost,
        Double completionRate
    ) {}
}
