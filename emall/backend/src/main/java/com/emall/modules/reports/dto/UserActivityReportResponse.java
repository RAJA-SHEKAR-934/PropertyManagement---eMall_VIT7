package com.emall.modules.reports.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record UserActivityReportResponse(
    String id,
    String title,
    String type,
    LocalDate startDate,
    LocalDate endDate,
    List<UserActivityData> userActivityData,
    Integer totalActiveUsers,
    Double averageSessionDuration,
    String mostActiveUser,
    ReportSummary summary
) {
    public record UserActivityData(
        Long userId,
        String userName,
        Integer loginCount,
        LocalDateTime lastLogin,
        Integer actionsPerformed,
        String role
    ) {}
}
