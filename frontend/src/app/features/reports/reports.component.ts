import { Component } from '@angular/core';
import { ChartConfiguration, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss'
})
export class ReportsComponent {
  // Filters
  dateFrom = new Date();
  dateTo = new Date(new Date().setDate(new Date().getDate() + 7));

  // Utilization bar chart
  public utilizationData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Shops', 'Atrium', 'Cinema', 'Banners', 'Food Court'],
    datasets: [{ label: 'Utilization %', data: [70, 55, 80, 40, 65], backgroundColor: '#3b82f6' }]
  };
  public utilizationOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { y: { min: 0, max: 100, ticks: { stepSize: 20 } } }
  };

  // Revenue stacked chart by category
  public revenueData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Shops', data: [120, 150, 180, 130, 160, 190], backgroundColor: '#22c55e' },
      { label: 'Atrium', data: [50, 60, 80, 40, 70, 90], backgroundColor: '#f59e0b' },
      { label: 'Banners', data: [10, 20, 15, 25, 30, 35], backgroundColor: '#6366f1' }
    ]
  };
  public revenueOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { x: { stacked: true }, y: { stacked: true } }
  };
}
