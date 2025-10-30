package com.emall.modules.reports.dto;

import java.time.LocalDate;
import java.util.List;

public record RevenueReportResponse(
    String id,
    String title,
    String type,
    LocalDate startDate,
    LocalDate endDate,
    List<RevenueData> revenueData,
    Double totalRevenue,
    Double averageMonthlyRevenue,
    String topRevenueSource,
    ReportSummary summary
) {
    public record RevenueData(
        String period,
        Double totalRevenue,
        Double bookingRevenue,
        Double maintenanceRevenue,
        Double otherRevenue
    ) {}
}
