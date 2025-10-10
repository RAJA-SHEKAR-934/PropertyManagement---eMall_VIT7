import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { AsyncPipe, NgForOf, NgIf, DecimalPipe, CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration } from '../../core/config/chart.config';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService } from '../../core/services/dashboard.service';
import { RoleCode } from '../../core/models/user.model';
import { DashboardStats } from '../../core/models/dashboard.model';

interface FeatureCard {
  title: string;
  icon: string;
  description: string;
  link: string;
  roles: RoleCode[];
}

interface KpiMetric {
  label: string;
  value: string;
  icon: string;
  color: string;
  trend?: number;
  loading?: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AsyncPipe, NgIf, NgForOf, DecimalPipe, CurrencyPipe,
    MatCardModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule,
    RouterLink, NgChartsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  readonly authService = inject(AuthService);
  readonly dashboardService = inject(DashboardService);

  loading = signal(true);
  dashboardStats = signal<DashboardStats | null>(null);

  kpiMetrics = signal<KpiMetric[]>([
    {
      label: 'Today\'s Bookings',
      value: '...',
      icon: 'calendar_today',
      color: '#1976d2',
      loading: true
    },
    {
      label: 'Monthly Revenue',
      value: '...',
      icon: 'payments',
      color: '#4caf50',
      loading: true
    },
    {
      label: 'Occupancy Rate',
      value: '...',
      icon: 'trending_up',
      color: '#ff9800',
      loading: true
    },
    {
      label: 'Open Complaints',
      value: '...',
      icon: 'report_problem',
      color: '#f44336',
      loading: true
    }
  ]);

  readonly featureCards: FeatureCard[] = [
    {
      title: 'Property Calendar',
      icon: 'event',
      description: 'Manage property schedules, bookings, and maintenance events.',
      link: '/calendar',
      roles: []
    },
    {
      title: 'Analytics & Reports',
      icon: 'analytics',
      description: 'View comprehensive reports on occupancy, revenue, and operations.',
      link: '/reports',
      roles: ['ADMIN', 'MARKETING_STAFF']
    },
    {
      title: 'Manage Users',
      icon: 'group',
      description: 'Create and manage tenant and staff accounts.',
      link: '/users',
      roles: ['ADMIN']
    },
    {
      title: 'Organizations',
      icon: 'domain',
      description: 'Onboard new mall organizations and update profiles.',
      link: '/orgs',
      roles: ['ADMIN']
    }
  ];

  // Chart configurations
  revenueChartData = signal<ChartConfiguration['data']>({
    datasets: [],
    labels: []
  });

  revenueChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      title: {
        display: true,
        text: 'Revenue Trend (Last 6 Months)',
        font: { size: 16, weight: 'bold' }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '₹' + value.toLocaleString('en-IN');
          }
        }
      }
    }
  };

  utilizationChartData = signal<ChartConfiguration['data']>({
    datasets: [],
    labels: []
  });

  utilizationChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'right'
      },
      title: {
        display: true,
        text: 'Space Utilization',
        font: { size: 16, weight: 'bold' }
      }
    }
  };

  complaintChartData = signal<ChartConfiguration['data']>({
    datasets: [],
    labels: []
  });

  complaintChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: 'Complaint Status',
        font: { size: 16, weight: 'bold' }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  };

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.loading.set(true);
    this.dashboardService.getDashboardStats().subscribe({
      next: (stats) => {
        this.dashboardStats.set(stats);
        this.updateKPIMetrics(stats);
        this.updateCharts(stats);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Failed to load dashboard stats:', error);
        this.loading.set(false);
      }
    });
  }

  private updateKPIMetrics(stats: DashboardStats): void {
    this.kpiMetrics.set([
      {
        label: 'Today\'s Bookings',
        value: stats.kpiMetrics.totalBookingsToday.toString(),
        icon: 'calendar_today',
        color: '#1976d2',
        loading: false
      },
      {
        label: 'Monthly Revenue',
        value: '₹' + stats.kpiMetrics.monthlyRevenue.toLocaleString('en-IN'),
        icon: 'payments',
        color: '#4caf50',
        loading: false
      },
      {
        label: 'Occupancy Rate',
        value: stats.kpiMetrics.occupancyPercentage.toFixed(1) + '%',
        icon: 'trending_up',
        color: '#ff9800',
        loading: false
      },
      {
        label: 'Open Complaints',
        value: stats.kpiMetrics.openComplaints.toString(),
        icon: 'report_problem',
        color: '#f44336',
        loading: false
      }
    ]);
  }

  private updateCharts(stats: DashboardStats): void {
    // Revenue Line Chart
    this.revenueChartData.set({
      labels: stats.revenueData.last6Months.map(m => m.month),
      datasets: [
        {
          label: 'Revenue (₹)',
          data: stats.revenueData.last6Months.map(m => m.revenue),
          borderColor: '#4caf50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          tension: 0.4,
          fill: true
        }
      ]
    });

    // Space Utilization Doughnut Chart
    this.utilizationChartData.set({
      labels: ['Occupied', 'Available', 'Maintenance'],
      datasets: [
        {
          data: [
            stats.spaceUtilization.occupiedSpaces,
            stats.spaceUtilization.availableSpaces,
            stats.spaceUtilization.maintenanceSpaces
          ],
          backgroundColor: ['#1976d2', '#4caf50', '#ff9800'],
          hoverBackgroundColor: ['#1565c0', '#388e3c', '#f57c00']
        }
      ]
    });

    // Complaint Status Bar Chart
    this.complaintChartData.set({
      labels: ['Open', 'In Progress', 'Resolved', 'Closed'],
      datasets: [
        {
          label: 'Complaints',
          data: [
            stats.complaintStats.openComplaints,
            stats.complaintStats.inProgressComplaints,
            stats.complaintStats.resolvedComplaints,
            stats.complaintStats.closedComplaints
          ],
          backgroundColor: ['#f44336', '#ff9800', '#4caf50', '#9e9e9e'],
          borderColor: ['#d32f2f', '#f57c00', '#388e3c', '#757575'],
          borderWidth: 1
        }
      ]
    });
  }

  canAccess(card: FeatureCard): boolean {
    if (card.roles.length === 0) {
      return true; // No role restrictions
    }
    return card.roles.some(role => this.authService.hasRole(role));
  }
}
