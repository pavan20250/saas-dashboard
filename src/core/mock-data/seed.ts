import type { Campaign } from "@/shared/types/campaign";
import type { PerformanceMetric } from "@/shared/types/performance";
import type { Asset } from "@/shared/types/asset";

const channels = ["Email", "Social", "Display", "Search", "Video"];
const statuses = ["draft", "active", "paused", "completed", "archived"] as const;

function randomId(): string {
  return Math.random().toString(36).slice(2, 11);
}

function randomDate(start: Date, end: Date): string {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  ).toISOString();
}

export function seedCampaigns(count: number): Campaign[] {
  const campaigns: Campaign[] = [];
  const start = new Date(2024, 0, 1);
  const end = new Date(2025, 11, 31);

  for (let i = 0; i < count; i++) {
    const createdAt = randomDate(new Date(2024, 0, 1), new Date());
    campaigns.push({
      id: `camp-${i + 1}`,
      name: `Campaign ${i + 1} - ${channels[i % channels.length]}`,
      status: statuses[i % statuses.length],
      channel: channels[i % channels.length],
      budget: Math.round((Math.random() * 50000 + 5000) / 1000) * 1000,
      startDate: randomDate(start, end),
      endDate: randomDate(start, end),
      createdAt,
      updatedAt: createdAt,
      description: `Description for campaign ${i + 1}.`,
      targetAudience: ["18-24", "25-34", "35-44", "45+"][i % 4],
    });
  }
  return campaigns;
}

export function seedPerformanceMetrics(
  campaignId: string,
  days: number
): PerformanceMetric[] {
  const metrics: PerformanceMetric[] = [];
  const base = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(d.getDate() - i);
    metrics.push({
      date: d.toISOString().slice(0, 10),
      impressions: Math.floor(Math.random() * 10000) + 1000,
      clicks: Math.floor(Math.random() * 500) + 50,
      conversions: Math.floor(Math.random() * 50) + 5,
      spend: Math.round((Math.random() * 500 + 50) * 100) / 100,
    });
  }
  return metrics;
}

export function seedAssets(campaignId: string, count: number): Asset[] {
  const types = ["image/png", "image/jpeg", "application/pdf", "video/mp4"];
  const assets: Asset[] = [];
  for (let i = 0; i < count; i++) {
    assets.push({
      id: `asset-${campaignId}-${i + 1}`,
      name: `asset-${i + 1}.${i % 2 === 0 ? "png" : "pdf"}`,
      size: Math.floor(Math.random() * 5_000_000) + 100_000,
      type: types[i % types.length],
      status: "ready",
      progress: 100,
      uploadedAt: new Date().toISOString(),
      campaignId,
    });
  }
  return assets;
}
