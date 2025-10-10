package com.emall.modules.dashboard.service;

import com.emall.modules.booking.entity.Booking;
import com.emall.modules.complaint.entity.Complaint;
import com.emall.modules.dashboard.dto.DashboardStats;
import com.emall.modules.dashboard.dto.DashboardStats.*;
import com.emall.modules.space.entity.BusinessSpace;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
public class DashboardService {

    @PersistenceContext
    private EntityManager entityManager;

    public DashboardStats getDashboardStats() {
        return new DashboardStats(
            getKPIMetrics(),
            getRevenueData(),
            getSpaceUtilization(),
            getComplaintStats()
        );
    }

    private KPIMetrics getKPIMetrics() {
        LocalDate today = LocalDate.now();

        // Total bookings today (bookings that are active today)
        Long bookingsToday = entityManager.createQuery(
            "SELECT COUNT(b) FROM Booking b WHERE b.startDate <= :today AND b.endDate >= :today AND b.status = :status",
            Long.class
        )
        .setParameter("today", today)
        .setParameter("status", Booking.Status.CONFIRMED)
        .getSingleResult();

        // Monthly revenue (current month)
        YearMonth currentMonth = YearMonth.now();
        LocalDate monthStart = currentMonth.atDay(1);
        LocalDate monthEnd = currentMonth.atEndOfMonth();

        BigDecimal monthlyRevenue = entityManager.createQuery(
            "SELECT COALESCE(SUM(b.totalAmount), 0) FROM Booking b WHERE b.startDate >= :monthStart AND b.startDate <= :monthEnd",
            BigDecimal.class
        )
        .setParameter("monthStart", monthStart)
        .setParameter("monthEnd", monthEnd)
        .getSingleResult();

        // Occupancy percentage
        Long totalSpaces = entityManager.createQuery("SELECT COUNT(bs) FROM BusinessSpace bs", Long.class)
            .getSingleResult();

        Long occupiedSpaces = entityManager.createQuery(
            "SELECT COUNT(bs) FROM BusinessSpace bs WHERE bs.status = :status",
            Long.class
        )
        .setParameter("status", BusinessSpace.Status.OCCUPIED)
        .getSingleResult();

        double occupancyPercentage = totalSpaces > 0 ? (occupiedSpaces * 100.0 / totalSpaces) : 0.0;

        // Open complaints
        Long openComplaints = entityManager.createQuery(
            "SELECT COUNT(c) FROM Complaint c WHERE c.status = :status",
            Long.class
        )
        .setParameter("status", Complaint.Status.OPEN)
        .getSingleResult();

        return new KPIMetrics(
            bookingsToday != null ? bookingsToday : 0L,
            monthlyRevenue != null ? monthlyRevenue : BigDecimal.ZERO,
            Math.round(occupancyPercentage * 10.0) / 10.0,
            openComplaints != null ? openComplaints : 0L
        );
    }

    private RevenueData getRevenueData() {
        List<MonthlyRevenue> monthlyRevenues = new ArrayList<>();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMM yyyy");

        // Get revenue for last 6 months
        for (int i = 5; i >= 0; i--) {
            YearMonth month = YearMonth.now().minusMonths(i);
            LocalDate monthStart = month.atDay(1);
            LocalDate monthEnd = month.atEndOfMonth();

            BigDecimal revenue = entityManager.createQuery(
                "SELECT COALESCE(SUM(b.totalAmount), 0) FROM Booking b WHERE b.startDate >= :monthStart AND b.startDate <= :monthEnd",
                BigDecimal.class
            )
            .setParameter("monthStart", monthStart)
            .setParameter("monthEnd", monthEnd)
            .getSingleResult();

            monthlyRevenues.add(new MonthlyRevenue(
                monthStart.format(formatter),
                revenue != null ? revenue : BigDecimal.ZERO
            ));
        }

        return new RevenueData(monthlyRevenues);
    }

    private SpaceUtilization getSpaceUtilization() {
        Long totalSpaces = entityManager.createQuery("SELECT COUNT(bs) FROM BusinessSpace bs", Long.class)
            .getSingleResult();

        Long occupiedSpaces = entityManager.createQuery(
            "SELECT COUNT(bs) FROM BusinessSpace bs WHERE bs.status = :status",
            Long.class
        )
        .setParameter("status", BusinessSpace.Status.OCCUPIED)
        .getSingleResult();

        Long availableSpaces = entityManager.createQuery(
            "SELECT COUNT(bs) FROM BusinessSpace bs WHERE bs.status = :status",
            Long.class
        )
        .setParameter("status", BusinessSpace.Status.AVAILABLE)
        .getSingleResult();

        Long maintenanceSpaces = entityManager.createQuery(
            "SELECT COUNT(bs) FROM BusinessSpace bs WHERE bs.status = :status",
            Long.class
        )
        .setParameter("status", BusinessSpace.Status.MAINTENANCE)
        .getSingleResult();

        return new SpaceUtilization(
            totalSpaces != null ? totalSpaces : 0L,
            occupiedSpaces != null ? occupiedSpaces : 0L,
            availableSpaces != null ? availableSpaces : 0L,
            maintenanceSpaces != null ? maintenanceSpaces : 0L
        );
    }

    private ComplaintStats getComplaintStats() {
        Long openComplaints = entityManager.createQuery(
            "SELECT COUNT(c) FROM Complaint c WHERE c.status = :status",
            Long.class
        )
        .setParameter("status", Complaint.Status.OPEN)
        .getSingleResult();

        Long inProgressComplaints = entityManager.createQuery(
            "SELECT COUNT(c) FROM Complaint c WHERE c.status = :status",
            Long.class
        )
        .setParameter("status", Complaint.Status.IN_PROGRESS)
        .getSingleResult();

        Long resolvedComplaints = entityManager.createQuery(
            "SELECT COUNT(c) FROM Complaint c WHERE c.status = :status",
            Long.class
        )
        .setParameter("status", Complaint.Status.RESOLVED)
        .getSingleResult();

        Long closedComplaints = entityManager.createQuery(
            "SELECT COUNT(c) FROM Complaint c WHERE c.status = :status",
            Long.class
        )
        .setParameter("status", Complaint.Status.CLOSED)
        .getSingleResult();

        return new ComplaintStats(
            openComplaints != null ? openComplaints : 0L,
            inProgressComplaints != null ? inProgressComplaints : 0L,
            resolvedComplaints != null ? resolvedComplaints : 0L,
            closedComplaints != null ? closedComplaints : 0L
        );
    }
}
