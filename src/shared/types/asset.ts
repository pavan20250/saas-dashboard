export type AssetStatus = "uploading" | "ready" | "failed";

export interface Asset {
  id: string;
  name: string;
  size: number;
  type: string;
  status: AssetStatus;
  progress: number;
  uploadedAt: string;
  campaignId: string;
}
