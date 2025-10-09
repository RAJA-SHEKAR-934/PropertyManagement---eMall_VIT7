import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { ReportService } from '../../services/report.service';
import { MaintenanceReport } from '../../models/report.model';

@Component({
  selector: 'app-maintenance-report',
  template: `
    <div class="maintenance-report" *ngIf="!isLoading && maintenanceReport">
      <div class="summary-cards">
        <mat-card class="summary-card">
          <mat-card-content>
            <div class="summary-content">
              <div class="summary-icon">
                <mat-icon>build</mat-icon>
              </div>
              <div class="summary-details">
                <h3>{{ maintenanceReport.totalMaintenanceRequests }}</h3>
                <p>Total Requests</p>
                <div class="trend text-red-600">
                  <mat-icon>trending_down</mat-icon>
                  <span>{{ maintenanceReport.summary?.changePercentage | number:'1.1-1' }}%</span>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <div class="chart-container">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Maintenance by Type</mat-card-title>
            <mat-card-subtitle>Distribution of maintenance requests</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="chart-wrapper">
              <canvas 
                baseChart
                [data]="pieChartData"
                [options]="pieChartOptions"
                [type]="pieChartType">
              </canvas>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
    
    <div class="loading-container" *ngIf="isLoading">
      <mat-spinner diameter="40"></mat-spinner>
      <p>Loading maintenance data...</p>
    </div>
  `,
  styleUrls: ['../occupancy-report/occupancy-report.component.scss']
})
export class MaintenanceReportComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  maintenanceReport: MaintenanceReport | null = null;
  isLoading = true;

  pieChartType = 'pie' as const;
  pieChartData: ChartData<'pie'> = { labels: [], datasets: [] };
  pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'right' }
    }
  };

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.loadMaintenanceReport();
    this.reportService.currentDateRange$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.loadMaintenanceReport());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadMaintenanceReport(): void {
    this.isLoading = true;
    this.reportService.getMaintenanceReport()
      .pipe(takeUntil(this.destroy$))
      .subscribe(report => {
        this.maintenanceReport = report;
        this.updateCharts();
        this.isLoading = false;
      });
  }

  private updateCharts(): void {
    if (!this.maintenanceReport) return;

    this.pieChartData = {
      labels: this.maintenanceReport.maintenanceData.map(item => item.maintenanceType),
      datasets: [{
        data: this.maintenanceReport.maintenanceData.map(item => item.count),
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
      }]
    };
  }
}