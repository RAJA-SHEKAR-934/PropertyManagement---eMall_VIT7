import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { ReportService } from '../../services/report.service';
import { OccupancyReport } from '../../models/report.model';

@Component({
  selector: 'app-occupancy-report',
  templateUrl: './occupancy-report.component.html',
  styleUrls: ['./occupancy-report.component.scss']
})
export class OccupancyReportComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  occupancyReport: OccupancyReport | null = null;
  isLoading = true;

  // Chart configurations
  barChartType = 'bar' as const;
  doughnutChartType = 'doughnut' as const;

  barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  };

  doughnutChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: []
  };

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `${context.dataset.label}: ${context.parsed.y}%`;
          }
        }
      }
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Spaces'
        }
      },
      y: {
        display: true,
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Occupancy Rate (%)'
        }
      }
    }
  };

  doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'right'
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.parsed;
            const total = (context.dataset.data as number[]).reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value} days (${percentage}%)`;
          }
        }
      }
    }
  };

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.loadOccupancyReport();
    
    // Listen for date range changes
    this.reportService.currentDateRange$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.loadOccupancyReport();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadOccupancyReport(): void {
    this.isLoading = true;
    
    this.reportService.getOccupancyReport()
      .pipe(takeUntil(this.destroy$))
      .subscribe(report => {
        this.occupancyReport = report;
        this.updateCharts();
        this.isLoading = false;
      });
  }

  private updateCharts(): void {
    if (!this.occupancyReport) return;

    // Update bar chart - Occupancy rates by space
    this.barChartData = {
      labels: this.occupancyReport.occupancyData.map(item => item.spaceName),
      datasets: [{
        label: 'Occupancy Rate',
        data: this.occupancyReport.occupancyData.map(item => item.occupancyRate),
        backgroundColor: this.occupancyReport.occupancyData.map(item => 
          item.occupancyRate >= 90 ? '#4CAF50' : 
          item.occupancyRate >= 80 ? '#2196F3' : 
          item.occupancyRate >= 70 ? '#FF9800' : '#F44336'
        ),
        borderColor: '#1976D2',
        borderWidth: 1
      }]
    };

    // Update doughnut chart - Total occupied vs vacant days
    const totalOccupiedDays = this.occupancyReport.occupancyData.reduce((sum, item) => sum + item.occupiedDays, 0);
    const totalVacantDays = this.occupancyReport.occupancyData.reduce((sum, item) => sum + (item.totalDays - item.occupiedDays), 0);

    this.doughnutChartData = {
      labels: ['Occupied Days', 'Vacant Days'],
      datasets: [{
        data: [totalOccupiedDays, totalVacantDays],
        backgroundColor: ['#4CAF50', '#F44336'],
        borderColor: ['#388E3C', '#D32F2F'],
        borderWidth: 2
      }]
    };
  }

  getTrendIcon(): string {
    if (!this.occupancyReport?.summary) return 'trending_flat';
    
    switch (this.occupancyReport.summary.trend) {
      case 'up': return 'trending_up';
      case 'down': return 'trending_down';
      default: return 'trending_flat';
    }
  }

  getTrendColor(): string {
    if (!this.occupancyReport?.summary) return 'text-gray-500';
    
    switch (this.occupancyReport.summary.trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      default: return 'text-gray-500';
    }
  }
}