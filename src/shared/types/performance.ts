export interface PerformanceMetric {
  date: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
}

export interface PerformanceSummary {
  totalImpressions: number;
  totalClicks: number;
  totalConversions: number;
  totalSpend: number;
  ctr: number;
  conversionRate: number;
}
