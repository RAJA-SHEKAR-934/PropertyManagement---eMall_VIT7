import { Component, Input, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { NgChartsModule, BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType, ChartData } from 'chart.js';

@Component({
  selector: 'app-chart-wrapper',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatIconModule, 
    MatButtonModule, 
    MatMenuModule,
    NgChartsModule
  ],
  template: `
    <mat-card class="chart-card">
      <mat-card-header class="chart-header">
        <mat-card-title class="chart-title">
          <mat-icon *ngIf="icon">{{ icon }}</mat-icon>
          {{ title }}
        </mat-card-title>
        <mat-card-subtitle *ngIf="subtitle">{{ subtitle }}</mat-card-subtitle>
        <div class="chart-actions">
          <button mat-icon-button [matMenuTriggerFor]="chartMenu" *ngIf="showMenu">
            <mat-icon>more_vert</mat-icon>
          </button>
          <mat-menu #chartMenu="matMenu">
            <button mat-menu-item (click)="exportChart('png')">
              <mat-icon>image</mat-icon>
              Export as PNG
            </button>
            <button mat-menu-item (click)="exportChart('pdf')">
              <mat-icon>picture_as_pdf</mat-icon>
              Export as PDF
            </button>
            <button mat-menu-item (click)="refreshChart()">
              <mat-icon>refresh</mat-icon>
              Refresh Data
            </button>
          </mat-menu>
        </div>
      </mat-card-header>
      
      <mat-card-content class="chart-content">
        <div class="chart-container" [style.height.px]="height">
          <canvas 
            baseChart
            [data]="chartData"
            [type]="chartType"
            [options]="chartOptions"
            #chartCanvas>
          </canvas>
        </div>
        
        <div class="chart-summary" *ngIf="summary">
          <div class="summary-item" *ngFor="let item of summary">
            <span class="summary-label">{{ item.label }}:</span>
            <span class="summary-value" [ngClass]="item.class">{{ item.value }}</span>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .chart-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      
      .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 16px 16px 0 16px;
        
        .chart-title {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0;
          
          mat-icon {
            color: #1976d2;
          }
        }
        
        .chart-actions {
          margin-left: auto;
        }
      }
      
      .chart-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 16px;
        
        .chart-container {
          flex: 1;
          position: relative;
          min-height: 200px;
          
          canvas {
            max-height: 100%;
          }
        }
        
        .chart-summary {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid #e0e0e0;
          
          .summary-item {
            display: flex;
            flex-direction: column;
            gap: 4px;
            
            .summary-label {
              font-size: 0.875rem;
              color: #666;
              font-weight: 500;
            }
            
            .summary-value {
              font-size: 1.125rem;
              font-weight: 600;
              
              &.positive {
                color: #4caf50;
              }
              
              &.negative {
                color: #f44336;
              }
              
              &.neutral {
                color: #333;
              }
            }
          }
        }
      }
    }
    
    @media (max-width: 768px) {
      .chart-card {
        .chart-header {
          flex-direction: column;
          gap: 8px;
          align-items: stretch;
          
          .chart-actions {
            margin-left: 0;
            align-self: flex-end;
          }
        }
        
        .chart-content {
          .chart-summary {
            .summary-item {
              flex: 1;
              min-width: 120px;
            }
          }
        }
      }
    }
  `]
})
export class ChartWrapperComponent implements OnInit, OnDestroy {
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;
  @ViewChild('chartCanvas') chartCanvas?: ElementRef<HTMLCanvasElement>;
  
  @Input() title: string = '';
  @Input() subtitle?: string;
  @Input() icon?: string;
  @Input() chartType: ChartType = 'bar';
  @Input() chartData: ChartData = { labels: [], datasets: [] };
  @Input() chartOptions: ChartConfiguration['options'] = {};
  @Input() height: number = 400;
  @Input() showMenu: boolean = true;
  @Input() summary?: Array<{
    label: string;
    value: string;
    class?: 'positive' | 'negative' | 'neutral';
  }>;
  
  ngOnInit(): void {
    this.setupDefaultOptions();
  }
  
  ngOnDestroy(): void {
    // Cleanup if needed
  }
  
  private setupDefaultOptions(): void {
    const defaultOptions: ChartConfiguration['options'] = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        },
        tooltip: {
          enabled: true,
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        x: {
          display: true,
          grid: {
            display: false
          }
        },
        y: {
          display: true,
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.1)'
          }
        }
      }
    };
    
    this.chartOptions = {
      ...defaultOptions,
      ...this.chartOptions
    };
  }
  
  exportChart(format: 'png' | 'pdf'): void {
    if (!this.chartCanvas?.nativeElement) {
      return;
    }
    
    const canvas = this.chartCanvas.nativeElement;
    const link = document.createElement('a');
    
    if (format === 'png') {
      link.download = `${this.title.toLowerCase().replace(/\s+/g, '-')}-chart.png`;
      link.href = canvas.toDataURL('image/png');
    } else {
      // For PDF export, you might want to use a library like jsPDF
      console.log('PDF export not implemented yet');
      return;
    }
    
    link.click();
  }
  
  refreshChart(): void {
    this.chart?.update();
  }
}