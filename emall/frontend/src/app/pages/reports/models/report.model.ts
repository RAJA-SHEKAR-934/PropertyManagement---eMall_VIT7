export type ReportType = 'occupancy' | 'revenue' | 'maintenance' | 'user-activity';

export interface ReportDateRange {
  start: Date;
  end: Date;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  category?: string;
  color?: string;
}

export interface ReportData {
  id: string;
  title: string;
  type: ReportType;
  data: ChartDataPoint[];
  dateRange: ReportDateRange;
  generatedAt: Date;
  summary?: ReportSummary;
}

export interface ReportSummary {
  totalValue: number;
  changeFromPrevious: number;
  changePercentage: number;
  trend: 'up' | 'down' | 'stable';
  additionalMetrics?: { [key: string]: number | string };
}

// Occupancy Report Models
export interface OccupancyData {
  spaceId: number;
  spaceName: string;
  totalDays: number;
  occupiedDays: number;
  occupancyRate: number;
  revenue: number;
}

export interface OccupancyReport extends ReportData {
  type: 'occupancy';
  occupancyData: OccupancyData[];
  averageOccupancyRate: number;
  totalSpaces: number;
  occupiedSpaces: number;
}

// Revenue Report Models
export interface RevenueData {
  period: string;
  totalRevenue: number;
  bookingRevenue: number;
  maintenanceRevenue: number;
  otherRevenue: number;
}

export interface RevenueReport extends ReportData {
  type: 'revenue';
  revenueData: RevenueData[];
  totalRevenue: number;
  averageMonthlyRevenue: number;
  topRevenueSource: string;
}

// Maintenance Report Models
export interface MaintenanceData {
  maintenanceType: string;
  count: number;
  totalCost: number;
  averageCost: number;
  completionRate: number;
}

export interface MaintenanceReport extends ReportData {
  type: 'maintenance';
  maintenanceData: MaintenanceData[];
  totalMaintenanceRequests: number;
  totalMaintenanceCost: number;
  averageCompletionTime: number;
}

// User Activity Report Models
export interface UserActivityData {
  userId: number;
  userName: string;
  loginCount: number;
  lastLogin: Date;
  actionsPerformed: number;
  role: string;
}

export interface UserActivityReport extends ReportData {
  type: 'user-activity';
  userActivityData: UserActivityData[];
  totalActiveUsers: number;
  averageSessionDuration: number;
  mostActiveUser: string;
}

// Chart Configuration Models
export interface ChartConfig {
  type: 'bar' | 'line' | 'pie' | 'doughnut' | 'radar' | 'polarArea';
  responsive: boolean;
  maintainAspectRatio: boolean;
  plugins?: {
    legend?: {
      display: boolean;
      position?: 'top' | 'bottom' | 'left' | 'right';
    };
    tooltip?: {
      enabled: boolean;
      mode?: string;
    };
  };
  scales?: {
    x?: {
      display: boolean;
      title?: {
        display: boolean;
        text: string;
      };
    };
    y?: {
      display: boolean;
      beginAtZero: boolean;
      title?: {
        display: boolean;
        text: string;
      };
    };
  };
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
  fill?: boolean;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

// Export/Import Models
export interface ExportOptions {
  format: 'pdf' | 'excel' | 'csv';
  includeCharts: boolean;
  dateRange: ReportDateRange;
  reportTypes: ReportType[];
}

export interface ReportFilter {
  dateRange: ReportDateRange;
  reportTypes?: ReportType[];
  spaceIds?: number[];
  userIds?: number[];
}