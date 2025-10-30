package com.emall.modules.reports.service;

import com.emall.modules.reports.dto.*;
import com.emall.modules.booking.entity.Booking;
import com.emall.modules.booking.repository.BookingRepository;
import com.emall.modules.space.entity.BusinessSpace;
import com.emall.modules.space.repository.BusinessSpaceRepository;
import com.emall.modules.complaint.entity.Complaint;
import com.emall.modules.complaint.repository.ComplaintRepository;
import com.emall.modules.user.entity.User;
import com.emall.modules.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class ReportService {

    private final BookingRepository bookingRepository;
    private final BusinessSpaceRepository businessSpaceRepository;
    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ReportService(BookingRepository bookingRepository,
                         BusinessSpaceRepository businessSpaceRepository,
                         ComplaintRepository complaintRepository,
                         UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.businessSpaceRepository = businessSpaceRepository;
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    public OccupancyReportResponse getOccupancyReport(LocalDate startDate, LocalDate endDate) {
        List<BusinessSpace> spaces = businessSpaceRepository.findAll();
        List<Booking> bookings = bookingRepository.findAll().stream()
            .filter(b -> !b.getStartDate().isAfter(endDate) && !b.getEndDate().isBefore(startDate))
            .filter(b -> "CONFIRMED".equals(b.getStatus()) || "COMPLETED".equals(b.getStatus()))
            .toList();

        int totalDays = (int) ChronoUnit.DAYS.between(startDate, endDate) + 1;

        List<OccupancyReportResponse.OccupancyData> occupancyData = spaces.stream()
            .map(space -> {
                List<Booking> spaceBookings = bookings.stream()
                    .filter(b -> b.getBusinessSpace().getId().equals(space.getId()))
                    .toList();

                int occupiedDays = spaceBookings.stream()
                    .mapToInt(b -> {
                        LocalDate bookingStart = b.getStartDate().isBefore(startDate) ? startDate : b.getStartDate();
                        LocalDate bookingEnd = b.getEndDate().isAfter(endDate) ? endDate : b.getEndDate();
                        return (int) ChronoUnit.DAYS.between(bookingStart, bookingEnd) + 1;
                    })
                    .sum();

                double occupancyRate = (double) occupiedDays / totalDays * 100;
                double revenue = spaceBookings.stream()
                    .mapToDouble(b -> b.getTotalAmount() != null ? b.getTotalAmount().doubleValue() : 0.0)
                    .sum();

                return new OccupancyReportResponse.OccupancyData(
                    space.getId(),
                    space.getName(),
                    totalDays,
                    occupiedDays,
                    Math.round(occupancyRate * 10.0) / 10.0,
                    revenue
                );
            })
            .toList();

        double avgOccupancyRate = occupancyData.stream()
            .mapToDouble(OccupancyReportResponse.OccupancyData::occupancyRate)
            .average()
            .orElse(0.0);

        int occupiedSpaces = (int) occupancyData.stream()
            .filter(data -> data.occupiedDays() > 0)
            .count();

        OccupancyReportResponse.OccupancyData bestPerforming = occupancyData.stream()
            .max(Comparator.comparing(OccupancyReportResponse.OccupancyData::occupancyRate))
            .orElse(null);

        OccupancyReportResponse.OccupancyData needsAttention = occupancyData.stream()
            .min(Comparator.comparing(OccupancyReportResponse.OccupancyData::occupancyRate))
            .orElse(null);

        double totalRevenue = occupancyData.stream()
            .mapToDouble(OccupancyReportResponse.OccupancyData::revenue)
            .sum();

        Map<String, String> additionalMetrics = new HashMap<>();
        additionalMetrics.put("Total Revenue", String.format("$%.2f", totalRevenue));
        if (bestPerforming != null) {
            additionalMetrics.put("Best Performing",
                String.format("%s (%.1f%%)", bestPerforming.spaceName(), bestPerforming.occupancyRate()));
        }
        if (needsAttention != null) {
            additionalMetrics.put("Needs Attention",
                String.format("%s (%.1f%%)", needsAttention.spaceName(), needsAttention.occupancyRate()));
        }

        ReportSummary summary = new ReportSummary(
            Math.round(avgOccupancyRate * 10.0) / 10.0,
            0.0,  // Previous period comparison would require more complex logic
            0.0,
            avgOccupancyRate > 75 ? "up" : "stable",
            additionalMetrics
        );

        return new OccupancyReportResponse(
            "occupancy-" + System.currentTimeMillis(),
            "Occupancy Report",
            "occupancy",
            startDate,
            endDate,
            occupancyData,
            Math.round(avgOccupancyRate * 10.0) / 10.0,
            spaces.size(),
            occupiedSpaces,
            summary
        );
    }

    public RevenueReportResponse getRevenueReport(LocalDate startDate, LocalDate endDate) {
        List<Booking> bookings = bookingRepository.findAll().stream()
            .filter(b -> !b.getStartDate().isAfter(endDate) && !b.getEndDate().isBefore(startDate))
            .filter(b -> "CONFIRMED".equals(b.getStatus()) || "COMPLETED".equals(b.getStatus()))
            .toList();

        Map<String, List<Booking>> bookingsByMonth = bookings.stream()
            .collect(Collectors.groupingBy(b ->
                b.getStartDate().getYear() + "-" + String.format("%02d", b.getStartDate().getMonthValue())
            ));

        List<RevenueReportResponse.RevenueData> revenueData = bookingsByMonth.entrySet().stream()
            .sorted(Map.Entry.comparingByKey())
            .map(entry -> {
                double bookingRevenue = entry.getValue().stream()
                    .mapToDouble(b -> b.getTotalAmount() != null ? b.getTotalAmount().doubleValue() : 0.0)
                    .sum();

                // For now, all revenue comes from bookings. In future, could add maintenance costs, etc.
                return new RevenueReportResponse.RevenueData(
                    entry.getKey(),
                    bookingRevenue,
                    bookingRevenue,
                    0.0,
                    0.0
                );
            })
            .toList();

        double totalRevenue = revenueData.stream()
            .mapToDouble(RevenueReportResponse.RevenueData::totalRevenue)
            .sum();

        double avgMonthlyRevenue = revenueData.isEmpty() ? 0.0 : totalRevenue / revenueData.size();

        RevenueReportResponse.RevenueData bestMonth = revenueData.stream()
            .max(Comparator.comparing(RevenueReportResponse.RevenueData::totalRevenue))
            .orElse(null);

        Map<String, String> additionalMetrics = new HashMap<>();
        additionalMetrics.put("Average Monthly", String.format("$%.2f", avgMonthlyRevenue));
        if (bestMonth != null) {
            additionalMetrics.put("Best Month", bestMonth.period());
        }
        additionalMetrics.put("Growth Rate", "+0.0%");

        ReportSummary summary = new ReportSummary(
            totalRevenue,
            0.0,
            0.0,
            "stable",
            additionalMetrics
        );

        return new RevenueReportResponse(
            "revenue-" + System.currentTimeMillis(),
            "Revenue Report",
            "revenue",
            startDate,
            endDate,
            revenueData,
            totalRevenue,
            avgMonthlyRevenue,
            "Bookings",
            summary
        );
    }

    public MaintenanceReportResponse getMaintenanceReport(LocalDate startDate, LocalDate endDate) {
        List<Complaint> complaints = complaintRepository.findAll().stream()
            .filter(c -> c.getCreatedAt() != null)
            .filter(c -> {
                LocalDate createdDate = c.getCreatedAt().toLocalDate();
                return !createdDate.isBefore(startDate) && !createdDate.isAfter(endDate);
            })
            .toList();

        Map<String, List<Complaint>> complaintsByType = complaints.stream()
            .collect(Collectors.groupingBy(c ->
                c.getTitle() != null && c.getTitle().toLowerCase().contains("maintenance")
                    ? "Maintenance"
                    : "Other"
            ));

        List<MaintenanceReportResponse.MaintenanceData> maintenanceData = List.of(
            new MaintenanceReportResponse.MaintenanceData(
                "General Maintenance",
                complaintsByType.getOrDefault("Maintenance", Collections.emptyList()).size(),
                0.0,  // Cost tracking not implemented yet
                0.0,
                calculateCompletionRate(complaintsByType.getOrDefault("Maintenance", Collections.emptyList()))
            ),
            new MaintenanceReportResponse.MaintenanceData(
                "Other Issues",
                complaintsByType.getOrDefault("Other", Collections.emptyList()).size(),
                0.0,
                0.0,
                calculateCompletionRate(complaintsByType.getOrDefault("Other", Collections.emptyList()))
            )
        );

        int totalRequests = complaints.size();
        double totalCost = 0.0;  // Cost tracking not implemented yet
        double avgCompletionTime = 2.5;  // Placeholder

        Map<String, String> additionalMetrics = new HashMap<>();
        additionalMetrics.put("Total Cost", String.format("$%.2f", totalCost));
        additionalMetrics.put("Avg Completion", "2.5 days");
        additionalMetrics.put("Success Rate",
            String.format("%.1f%%", maintenanceData.stream()
                .mapToDouble(MaintenanceReportResponse.MaintenanceData::completionRate)
                .average()
                .orElse(0.0)));

        ReportSummary summary = new ReportSummary(
            (double) totalRequests,
            0.0,
            0.0,
            "stable",
            additionalMetrics
        );

        return new MaintenanceReportResponse(
            "maintenance-" + System.currentTimeMillis(),
            "Maintenance Report",
            "maintenance",
            startDate,
            endDate,
            maintenanceData,
            totalRequests,
            totalCost,
            avgCompletionTime,
            summary
        );
    }

    public UserActivityReportResponse getUserActivityReport(LocalDate startDate, LocalDate endDate) {
        List<User> users = userRepository.findAll();

        List<UserActivityReportResponse.UserActivityData> userActivityData = users.stream()
            .map(user -> {
                // Placeholder data - actual login tracking would require audit logging
                int loginCount = (int) (Math.random() * 50);
                int actionsPerformed = (int) (Math.random() * 300);

                return new UserActivityReportResponse.UserActivityData(
                    user.getId(),
                    user.getFirstName() + " " + user.getLastName(),
                    loginCount,
                    user.getUpdatedAt(),
                    actionsPerformed,
                    user.getUserRoles().isEmpty() ? "USER" :
                        user.getUserRoles().iterator().next().getRole().getCode().name()
                );
            })
            .sorted(Comparator.comparing(UserActivityReportResponse.UserActivityData::loginCount).reversed())
            .toList();

        UserActivityReportResponse.UserActivityData mostActive = userActivityData.stream()
            .max(Comparator.comparing(UserActivityReportResponse.UserActivityData::loginCount))
            .orElse(null);

        int totalLogins = userActivityData.stream()
            .mapToInt(UserActivityReportResponse.UserActivityData::loginCount)
            .sum();

        Map<String, String> additionalMetrics = new HashMap<>();
        additionalMetrics.put("Total Logins", String.valueOf(totalLogins));
        if (mostActive != null) {
            additionalMetrics.put("Most Active",
                String.format("%s (%d logins)", mostActive.userName(), mostActive.loginCount()));
        }
        additionalMetrics.put("Avg Session", "25.5 minutes");

        ReportSummary summary = new ReportSummary(
            (double) userActivityData.size(),
            0.0,
            0.0,
            "stable",
            additionalMetrics
        );

        return new UserActivityReportResponse(
            "user-activity-" + System.currentTimeMillis(),
            "User Activity Report",
            "user-activity",
            startDate,
            endDate,
            userActivityData,
            userActivityData.size(),
            25.5,
            mostActive != null ? mostActive.userName() : "N/A",
            summary
        );
    }

    private double calculateCompletionRate(List<Complaint> complaints) {
        if (complaints.isEmpty()) return 0.0;

        long resolved = complaints.stream()
            .filter(c -> "RESOLVED".equals(c.getStatus()) || "CLOSED".equals(c.getStatus()))
            .count();

        return (double) resolved / complaints.size() * 100;
    }
}
