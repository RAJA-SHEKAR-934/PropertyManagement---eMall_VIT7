import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { ReportService } from '../../services/report.service';
import { UserActivityReport } from '../../models/report.model';

@Component({
  selector: 'app-user-activity-report',
  template: `
    <div class="user-activity-report" *ngIf="!isLoading && userActivityReport">
      <div class="summary-cards">
        <mat-card class="summary-card">
          <mat-card-content>
            <div class="summary-content">
              <div class="summary-icon">
                <mat-icon>people</mat-icon>
              </div>
              <div class="summary-details">
                <h3>{{ userActivityReport.totalActiveUsers }}</h3>
                <p>Active Users</p>
                <div class="trend text-green-600">
                  <mat-icon>trending_up</mat-icon>
                  <span>{{ userActivityReport.summary?.changePercentage | number:'1.1-1' }}%</span>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <div class="chart-container">
        <mat-card>
          <mat-card-header>
            <mat-card-title>User Login Activity</mat-card-title>
            <mat-card-subtitle>Login frequency by user</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="chart-wrapper">
              <canvas 
                baseChart
                [data]="barChartData"
                [options]="barChartOptions"
                [type]="barChartType">
              </canvas>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
    
    <div class="loading-container" *ngIf="isLoading">
      <mat-spinner diameter="40"></mat-spinner>
      <p>Loading user activity data...</p>
    </div>
  `,
  styleUrls: ['../occupancy-report/occupancy-report.component.scss']
})
export class UserActivityReportComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  userActivityReport: UserActivityReport | null = null;
  isLoading = true;

  barChartType = 'bar' as const;
  barChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'top' }
    },
    scales: {
      x: { display: true, title: { display: true, text: 'Users' } },
      y: { display: true, beginAtZero: true, title: { display: true, text: 'Login Count' } }
    }
  };

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.loadUserActivityReport();
    this.reportService.currentDateRange$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.loadUserActivityReport());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadUserActivityReport(): void {
    this.isLoading = true;
    this.reportService.getUserActivityReport()
      .pipe(takeUntil(this.destroy$))
      .subscribe(report => {
        this.userActivityReport = report;
        this.updateCharts();
        this.isLoading = false;
      });
  }

  private updateCharts(): void {
    if (!this.userActivityReport) return;

    this.barChartData = {
      labels: this.userActivityReport.userActivityData.map(item => item.userName),
      datasets: [{
        label: 'Login Count',
        data: this.userActivityReport.userActivityData.map(item => item.loginCount),
        backgroundColor: '#4CAF50',
        borderColor: '#388E3C',
        borderWidth: 1
      }]
    };
  }
}