import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { 
  ReportData, 
  ReportDateRange, 
  ReportFilter,
  OccupancyReport,
  RevenueReport,
  MaintenanceReport,
  UserActivityReport,
  ExportOptions,
  ChartData,
  ChartDataPoint
} from '../models/report.model';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private readonly apiUrl = `${environment.apiUrl}/api/reports`;
  private dateRangeSubject = new BehaviorSubject<ReportDateRange>({
    start: new Date(new Date().setMonth(new Date().getMonth() - 3)),
    end: new Date()
  });

  constructor(private http: HttpClient) {}

  // Date range management
  updateDateRange(dateRange: ReportDateRange): void {
    this.dateRangeSubject.next(dateRange);
  }

  get currentDateRange$(): Observable<ReportDateRange> {
    return this.dateRangeSubject.asObservable();
  }

  get currentDateRange(): ReportDateRange {
    return this.dateRangeSubject.value;
  }

  // Occupancy Reports
  getOccupancyReport(dateRange?: ReportDateRange): Observable<OccupancyReport> {
    const range = dateRange || this.currentDateRange;

    const params = {
      startDate: range.start.toISOString().split('T')[0],
      endDate: range.end.toISOString().split('T')[0]
    };

    return this.http.get<any>(`${this.apiUrl}/occupancy`, { params }).pipe(
      map(response => this.transformOccupancyReport(response.data, range))
    );
  }

  // Revenue Reports
  getRevenueReport(dateRange?: ReportDateRange): Observable<RevenueReport> {
    const range = dateRange || this.currentDateRange;

    const params = {
      startDate: range.start.toISOString().split('T')[0],
      endDate: range.end.toISOString().split('T')[0]
    };

    return this.http.get<any>(`${this.apiUrl}/revenue`, { params }).pipe(
      map(response => this.transformRevenueReport(response.data, range))
    );
  }

  // Maintenance Reports
  getMaintenanceReport(dateRange?: ReportDateRange): Observable<MaintenanceReport> {
    const range = dateRange || this.currentDateRange;

    const params = {
      startDate: range.start.toISOString().split('T')[0],
      endDate: range.end.toISOString().split('T')[0]
    };

    return this.http.get<any>(`${this.apiUrl}/maintenance`, { params }).pipe(
      map(response => this.transformMaintenanceReport(response.data, range))
    );
  }

  // User Activity Reports
  getUserActivityReport(dateRange?: ReportDateRange): Observable<UserActivityReport> {
    const range = dateRange || this.currentDateRange;

    const params = {
      startDate: range.start.toISOString().split('T')[0],
      endDate: range.end.toISOString().split('T')[0]
    };

    return this.http.get<any>(`${this.apiUrl}/user-activity`, { params }).pipe(
      map(response => this.transformUserActivityReport(response.data, range))
    );
  }

  // Export functionality
  exportReports(dateRange: ReportDateRange, options?: ExportOptions): Observable<Blob> {
    const exportOptions: ExportOptions = {
      format: 'pdf',
      includeCharts: true,
      dateRange,
      reportTypes: ['occupancy', 'revenue', 'maintenance', 'user-activity'],
      ...options
    };

    // In real implementation: return this.http.post(`${this.apiUrl}/export`, exportOptions, { responseType: 'blob' });
    
    // Mock PDF blob
    const mockPdfContent = 'Mock PDF content for reports export';
    const blob = new Blob([mockPdfContent], { type: 'application/pdf' });
    return of(blob);
  }

  // Chart data helpers
  convertToChartData(dataPoints: ChartDataPoint[]): ChartData {
    return {
      labels: dataPoints.map(point => point.label),
      datasets: [{
        label: 'Data',
        data: dataPoints.map(point => point.value),
        backgroundColor: dataPoints.map(point => point.color || '#2196F3'),
        borderColor: dataPoints.map(point => point.color || '#2196F3'),
        borderWidth: 1
      }]
    };
  }

  // Mock data generators
  private generateMockOccupancyReport(dateRange: ReportDateRange): OccupancyReport {
    const occupancyData = [
      { spaceId: 1, spaceName: 'Space A1', totalDays: 90, occupiedDays: 75, occupancyRate: 83.3, revenue: 15000 },
      { spaceId: 2, spaceName: 'Space A2', totalDays: 90, occupiedDays: 82, occupancyRate: 91.1, revenue: 18500 },
      { spaceId: 3, spaceName: 'Space B1', totalDays: 90, occupiedDays: 68, occupancyRate: 75.6, revenue: 12800 },
      { spaceId: 4, spaceName: 'Space B2', totalDays: 90, occupiedDays: 85, occupancyRate: 94.4, revenue: 19200 },
      { spaceId: 5, spaceName: 'Space C1', totalDays: 90, occupiedDays: 72, occupancyRate: 80.0, revenue: 14400 }
    ];

    return {
      id: 'occupancy-' + Date.now(),
      title: 'Occupancy Report',
      type: 'occupancy',
      data: occupancyData.map(item => ({
        label: item.spaceName,
        value: item.occupancyRate,
        category: 'occupancy'
      })),
      dateRange,
      generatedAt: new Date(),
      occupancyData,
      averageOccupancyRate: 84.9,
      totalSpaces: 5,
      occupiedSpaces: 5,
      summary: {
        totalValue: 84.9,
        changeFromPrevious: 2.3,
        changePercentage: 2.8,
        trend: 'up',
        additionalMetrics: {
          'Total Revenue': '$80,900',
          'Best Performing': 'Space B2 (94.4%)',
          'Needs Attention': 'Space B1 (75.6%)'
        }
      }
    };
  }

  private generateMockRevenueReport(dateRange: ReportDateRange): RevenueReport {
    const months = this.getMonthsBetweenDates(dateRange.start, dateRange.end);
    const revenueData = months.map(month => ({
      period: month,
      totalRevenue: Math.floor(Math.random() * 50000) + 30000,
      bookingRevenue: Math.floor(Math.random() * 35000) + 20000,
      maintenanceRevenue: Math.floor(Math.random() * 10000) + 5000,
      otherRevenue: Math.floor(Math.random() * 5000) + 2000
    }));

    const totalRevenue = revenueData.reduce((sum, item) => sum + item.totalRevenue, 0);

    return {
      id: 'revenue-' + Date.now(),
      title: 'Revenue Report',
      type: 'revenue',
      data: revenueData.map(item => ({
        label: item.period,
        value: item.totalRevenue,
        category: 'revenue'
      })),
      dateRange,
      generatedAt: new Date(),
      revenueData,
      totalRevenue,
      averageMonthlyRevenue: totalRevenue / revenueData.length,
      topRevenueSource: 'Bookings',
      summary: {
        totalValue: totalRevenue,
        changeFromPrevious: 15000,
        changePercentage: 8.5,
        trend: 'up',
        additionalMetrics: {
          'Average Monthly': `$${Math.round(totalRevenue / revenueData.length).toLocaleString()}`,
          'Best Month': revenueData.reduce((max, item) => item.totalRevenue > max.totalRevenue ? item : max).period,
          'Growth Rate': '+8.5%'
        }
      }
    };
  }

  private generateMockMaintenanceReport(dateRange: ReportDateRange): MaintenanceReport {
    const maintenanceData = [
      { maintenanceType: 'HVAC', count: 15, totalCost: 12500, averageCost: 833, completionRate: 93.3 },
      { maintenanceType: 'Plumbing', count: 8, totalCost: 6400, averageCost: 800, completionRate: 100 },
      { maintenanceType: 'Electrical', count: 12, totalCost: 9600, averageCost: 800, completionRate: 91.7 },
      { maintenanceType: 'Cleaning', count: 25, totalCost: 7500, averageCost: 300, completionRate: 96.0 },
      { maintenanceType: 'Security', count: 5, totalCost: 4000, averageCost: 800, completionRate: 100 }
    ];

    const totalRequests = maintenanceData.reduce((sum, item) => sum + item.count, 0);
    const totalCost = maintenanceData.reduce((sum, item) => sum + item.totalCost, 0);

    return {
      id: 'maintenance-' + Date.now(),
      title: 'Maintenance Report',
      type: 'maintenance',
      data: maintenanceData.map(item => ({
        label: item.maintenanceType,
        value: item.count,
        category: 'maintenance'
      })),
      dateRange,
      generatedAt: new Date(),
      maintenanceData,
      totalMaintenanceRequests: totalRequests,
      totalMaintenanceCost: totalCost,
      averageCompletionTime: 2.5,
      summary: {
        totalValue: totalRequests,
        changeFromPrevious: -3,
        changePercentage: -4.4,
        trend: 'down',
        additionalMetrics: {
          'Total Cost': `$${totalCost.toLocaleString()}`,
          'Avg Completion': '2.5 days',
          'Success Rate': '96.2%'
        }
      }
    };
  }

  private generateMockUserActivityReport(dateRange: ReportDateRange): UserActivityReport {
    const userActivityData = [
      { userId: 1, userName: 'John Admin', loginCount: 45, lastLogin: new Date(), actionsPerformed: 320, role: 'ADMIN' },
      { userId: 2, userName: 'Jane Manager', loginCount: 38, lastLogin: new Date(Date.now() - 86400000), actionsPerformed: 285, role: 'MARKETING_STAFF' },
      { userId: 3, userName: 'Bob Owner', loginCount: 22, lastLogin: new Date(Date.now() - 172800000), actionsPerformed: 156, role: 'SPACE_OWNER' },
      { userId: 4, userName: 'Alice Staff', loginCount: 31, lastLogin: new Date(Date.now() - 43200000), actionsPerformed: 198, role: 'MARKETING_STAFF' },
      { userId: 5, userName: 'Charlie Owner', loginCount: 18, lastLogin: new Date(Date.now() - 259200000), actionsPerformed: 124, role: 'SPACE_OWNER' }
    ];

    return {
      id: 'user-activity-' + Date.now(),
      title: 'User Activity Report',
      type: 'user-activity',
      data: userActivityData.map(item => ({
        label: item.userName,
        value: item.loginCount,
        category: 'user-activity'
      })),
      dateRange,
      generatedAt: new Date(),
      userActivityData,
      totalActiveUsers: userActivityData.length,
      averageSessionDuration: 25.5,
      mostActiveUser: 'John Admin',
      summary: {
        totalValue: userActivityData.length,
        changeFromPrevious: 1,
        changePercentage: 25.0,
        trend: 'up',
        additionalMetrics: {
          'Total Logins': userActivityData.reduce((sum, user) => sum + user.loginCount, 0).toString(),
          'Most Active': 'John Admin (45 logins)',
          'Avg Session': '25.5 minutes'
        }
      }
    };
  }

  // Transform backend responses to frontend models
  private transformOccupancyReport(data: any, range: ReportDateRange): OccupancyReport {
    return {
      ...data,
      dateRange: range,
      generatedAt: new Date(),
      data: data.occupancyData.map((item: any) => ({
        label: item.spaceName,
        value: item.occupancyRate,
        category: 'occupancy'
      }))
    };
  }

  private transformRevenueReport(data: any, range: ReportDateRange): RevenueReport {
    return {
      ...data,
      dateRange: range,
      generatedAt: new Date(),
      data: data.revenueData.map((item: any) => ({
        label: item.period,
        value: item.totalRevenue,
        category: 'revenue'
      }))
    };
  }

  private transformMaintenanceReport(data: any, range: ReportDateRange): MaintenanceReport {
    return {
      ...data,
      dateRange: range,
      generatedAt: new Date(),
      data: data.maintenanceData.map((item: any) => ({
        label: item.maintenanceType,
        value: item.count,
        category: 'maintenance'
      }))
    };
  }

  private transformUserActivityReport(data: any, range: ReportDateRange): UserActivityReport {
    return {
      ...data,
      dateRange: range,
      generatedAt: new Date(),
      data: data.userActivityData.map((item: any) => ({
        label: item.userName,
        value: item.loginCount,
        category: 'user-activity'
      })),
      userActivityData: data.userActivityData.map((item: any) => ({
        ...item,
        lastLogin: new Date(item.lastLogin)
      }))
    };
  }

  private getMonthsBetweenDates(startDate: Date, endDate: Date): string[] {
    const months = [];
    const current = new Date(startDate);
    
    while (current <= endDate) {
      months.push(current.toLocaleDateString('en-US', { year: 'numeric', month: 'short' }));
      current.setMonth(current.getMonth() + 1);
    }
    
    return months;
  }
}