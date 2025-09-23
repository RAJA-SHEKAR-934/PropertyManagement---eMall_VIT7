import { Component } from '@angular/core';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { Color, NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  // KPI values (stubbed; replace with API data)
  kpiBookingsToday = 12;
  kpiRevenueToday = 45000;
  kpiUtilization = 72;

  // Line chart for revenue over last 7 days
  public lineChartData: ChartConfiguration['data'] = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [12, 19, 3, 5, 2, 3, 9].map(v => v * 5000),
        label: 'Revenue (₹)',
        fill: true,
        tension: 0.4,
        borderColor: 'rgb(59,130,246)',
        backgroundColor: 'rgba(59,130,246,0.2)'
      }
    ]
  };
  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true } }
  };

  // Doughnut chart for space utilization
  public doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Occupied', 'Vacant'],
    datasets: [{
      data: [this.kpiUtilization, 100 - this.kpiUtilization],
      backgroundColor: ['#22c55e', '#e5e7eb']
    }]
  };
  public doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false
  };
}
