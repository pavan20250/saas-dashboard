import { mockStore } from "@/core/mock-data/store";
import { delay } from "@/shared/lib/delay";
import type { PerformanceMetric, PerformanceSummary } from "@/shared/types/performance";

const LOAD_DELAY_MS = 500;

export async function getPerformanceMetrics(campaignId: string): Promise<{
  metrics: PerformanceMetric[];
  summary: PerformanceSummary;
}> {
  await delay(LOAD_DELAY_MS);

  const metrics = mockStore.getPerformance(campaignId);

  const summary: PerformanceSummary = metrics.reduce(
    (acc, m) => ({
      totalImpressions: acc.totalImpressions + m.impressions,
      totalClicks: acc.totalClicks + m.clicks,
      totalConversions: acc.totalConversions + m.conversions,
      totalSpend: acc.totalSpend + m.spend,
      ctr: 0,
      conversionRate: 0,
    }),
    { totalImpressions: 0, totalClicks: 0, totalConversions: 0, totalSpend: 0, ctr: 0, conversionRate: 0 }
  );

  if (summary.totalImpressions > 0) {
    summary.ctr = (summary.totalClicks / summary.totalImpressions) * 100;
  }
  if (summary.totalClicks > 0) {
    summary.conversionRate = (summary.totalConversions / summary.totalClicks) * 100;
  }

  return { metrics, summary };
}
