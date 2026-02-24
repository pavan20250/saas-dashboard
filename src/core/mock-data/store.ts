import type { Campaign } from "@/shared/types/campaign";
import type { Job } from "@/shared/types/job";
import type { Asset } from "@/shared/types/asset";
import type { PerformanceMetric } from "@/shared/types/performance";
import { seedCampaigns, seedPerformanceMetrics, seedAssets } from "./seed";

class MockStore {
  private campaigns: Map<string, Campaign> = new Map();
  private jobs: Map<string, Job> = new Map();
  private assetsByCampaign: Map<string, Asset[]> = new Map();
  private performanceByCampaign: Map<string, PerformanceMetric[]> = new Map();

  constructor() {
    const campaigns = seedCampaigns(48);
    campaigns.forEach((c) => this.campaigns.set(c.id, c));
    campaigns.forEach((c) => {
      this.performanceByCampaign.set(c.id, seedPerformanceMetrics(c.id, 30));
      this.assetsByCampaign.set(c.id, seedAssets(c.id, 3 + (c.id.charCodeAt(c.id.length - 1) % 5)));
    });
  }

  getCampaigns(): Campaign[] {
    return Array.from(this.campaigns.values());
  }

  getCampaign(id: string): Campaign | undefined {
    return this.campaigns.get(id);
  }

  setCampaign(campaign: Campaign): void {
    this.campaigns.set(campaign.id, { ...campaign, updatedAt: new Date().toISOString() });
  }

  updateCampaignStatus(id: string, status: Campaign["status"]): void {
    const c = this.campaigns.get(id);
    if (c) this.setCampaign({ ...c, status });
  }

  getAssets(campaignId: string): Asset[] {
    return this.assetsByCampaign.get(campaignId) ?? [];
  }

  addAsset(asset: Asset): void {
    const list = this.assetsByCampaign.get(asset.campaignId) ?? [];
    list.push(asset);
    this.assetsByCampaign.set(asset.campaignId, list);
  }

  updateAsset(campaignId: string, assetId: string, updates: Partial<Asset>): void {
    const list = this.assetsByCampaign.get(campaignId) ?? [];
    const idx = list.findIndex((a) => a.id === assetId);
    if (idx !== -1) list[idx] = { ...list[idx], ...updates };
    this.assetsByCampaign.set(campaignId, list);
  }

  getPerformance(campaignId: string): PerformanceMetric[] {
    return this.performanceByCampaign.get(campaignId) ?? [];
  }

  getJob(id: string): Job | undefined {
    return this.jobs.get(id);
  }

  setJob(job: Job): void {
    this.jobs.set(job.id, job);
  }

  getJobs(): Job[] {
    return Array.from(this.jobs.values());
  }
}

export const mockStore = new MockStore();
