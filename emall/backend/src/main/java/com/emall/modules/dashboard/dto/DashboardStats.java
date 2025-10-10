package com.emall.modules.dashboard.dto;

import java.math.BigDecimal;
import java.util.List;

public record DashboardStats(
    KPIMetrics kpiMetrics,
    RevenueData revenueData,
    SpaceUtilization spaceUtilization,
    ComplaintStats complaintStats
) {
    public record KPIMetrics(
        long totalBookingsToday,
        BigDecimal monthlyRevenue,
        double occupancyPercentage,
        long openComplaints
    ) {}

    public record RevenueData(
        List<MonthlyRevenue> last6Months
    ) {}

    public record MonthlyRevenue(
        String month,
        BigDecimal revenue
    ) {}

    public record SpaceUtilization(
        long totalSpaces,
        long occupiedSpaces,
        long availableSpaces,
        long maintenanceSpaces
    ) {}

    public record ComplaintStats(
        long openComplaints,
        long inProgressComplaints,
        long resolvedComplaints,
        long closedComplaints
    ) {}
}
