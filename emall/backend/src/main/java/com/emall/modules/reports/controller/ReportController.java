package com.emall.modules.reports.controller;

import com.emall.common.api.ApiResponse;
import com.emall.modules.reports.dto.*;
import com.emall.modules.reports.service.ReportService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/reports")
@PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF')")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/occupancy")
    public ResponseEntity<ApiResponse<OccupancyReportResponse>> getOccupancyReport(
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate
    ) {
        OccupancyReportResponse report = reportService.getOccupancyReport(startDate, endDate);
        return ResponseEntity.ok(ApiResponse.ok(report, "Occupancy report generated successfully"));
    }

    @GetMapping("/revenue")
    public ResponseEntity<ApiResponse<RevenueReportResponse>> getRevenueReport(
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate
    ) {
        RevenueReportResponse report = reportService.getRevenueReport(startDate, endDate);
        return ResponseEntity.ok(ApiResponse.ok(report, "Revenue report generated successfully"));
    }

    @GetMapping("/maintenance")
    public ResponseEntity<ApiResponse<MaintenanceReportResponse>> getMaintenanceReport(
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate
    ) {
        MaintenanceReportResponse report = reportService.getMaintenanceReport(startDate, endDate);
        return ResponseEntity.ok(ApiResponse.ok(report, "Maintenance report generated successfully"));
    }

    @GetMapping("/user-activity")
    public ResponseEntity<ApiResponse<UserActivityReportResponse>> getUserActivityReport(
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate
    ) {
        UserActivityReportResponse report = reportService.getUserActivityReport(startDate, endDate);
        return ResponseEntity.ok(ApiResponse.ok(report, "User activity report generated successfully"));
    }
}
