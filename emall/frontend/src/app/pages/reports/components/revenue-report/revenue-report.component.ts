import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { ReportService } from '../../services/report.service';
import { RevenueReport } from '../../models/report.model';

@Component({
  selector: 'app-revenue-report',
  template: `
    <div class="revenue-report" *ngIf="!isLoading && revenueReport">
      <div class="summary-cards">
        <mat-card class="summary-card">
          <mat-card-content>
            <div class="summary-content">
              <div class="summary-icon">
                <mat-icon>attach_money</mat-icon>
              </div>
              <div class="summary-details">
                <h3>\${{ revenueReport.totalRevenue | number:'1.0-0' }}</h3>
                <p>Total Revenue</p>
                <div class="trend text-green-600">
                  <mat-icon>trending_up</mat-icon>
                  <span>{{ revenueReport.summary?.changePercentage | number:'1.1-1' }}%</span>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <div class="chart-container">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Revenue Trends</mat-card-title>
            <mat-card-subtitle>Monthly revenue breakdown</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="chart-wrapper">
              <canvas 
                baseChart
                [data]="lineChartData"
                [options]="lineChartOptions"
                [type]="lineChartType">
              </canvas>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
    
    <div class="loading-container" *ngIf="isLoading">
      <mat-spinner diameter="40"></mat-spinner>
      <p>Loading revenue data...</p>
    </div>
  `,
  styleUrls: ['../occupancy-report/occupancy-report.component.scss']
})
export class RevenueReportComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  revenueReport: RevenueReport | null = null;
  isLoading = true;

  lineChartType = 'line' as const;
  lineChartData: ChartData<'line'> = { labels: [], datasets: [] };
  lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'top' }
    },
    scales: {
      x: { display: true, title: { display: true, text: 'Period' } },
      y: { display: true, beginAtZero: true, title: { display: true, text: 'Revenue ($)' } }
    }
  };

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.loadRevenueReport();
    this.reportService.currentDateRange$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.loadRevenueReport());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadRevenueReport(): void {
    this.isLoading = true;
    this.reportService.getRevenueReport()
      .pipe(takeUntil(this.destroy$))
      .subscribe(report => {
        this.revenueReport = report;
        this.updateCharts();
        this.isLoading = false;
      });
  }

  private updateCharts(): void {
    if (!this.revenueReport) return;

    this.lineChartData = {
      labels: this.revenueReport.revenueData.map(item => item.period),
      datasets: [{
        label: 'Total Revenue',
        data: this.revenueReport.revenueData.map(item => item.totalRevenue),
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        fill: true
      }]
    };
  }
}