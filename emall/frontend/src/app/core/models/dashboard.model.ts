export interface DashboardStats {
  kpiMetrics: KPIMetrics;
  revenueData: RevenueData;
  spaceUtilization: SpaceUtilization;
  complaintStats: ComplaintStats;
}

export interface KPIMetrics {
  totalBookingsToday: number;
  monthlyRevenue: number;
  occupancyPercentage: number;
  openComplaints: number;
}

export interface RevenueData {
  last6Months: MonthlyRevenue[];
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export interface SpaceUtilization {
  totalSpaces: number;
  occupiedSpaces: number;
  availableSpaces: number;
  maintenanceSpaces: number;
}

export interface ComplaintStats {
  openComplaints: number;
  inProgressComplaints: number;
  resolvedComplaints: number;
  closedComplaints: number;
}
