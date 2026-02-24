import { mockStore } from "@/core/mock-data/store";
import { delay } from "@/shared/lib/delay";
import type { Asset } from "@/shared/types/asset";

const UPLOAD_DELAY_MS = 150;
const STEP_MS = 120;

export async function getAssetsByCampaignId(campaignId: string): Promise<Asset[]> {
  await delay(200);
  return mockStore.getAssets(campaignId);
}

export interface SimulatedUploadParams {
  campaignId: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  onProgress?: (progress: number) => void;
}

export async function simulateUpload(params: SimulatedUploadParams): Promise<Asset> {
  const { campaignId, fileName, fileSize, fileType, onProgress } = params;
  await delay(UPLOAD_DELAY_MS);

  const id = `asset-${campaignId}-${Date.now()}`;
  const asset: Asset = {
    id,
    name: fileName,
    size: fileSize,
    type: fileType,
    status: "uploading",
    progress: 0,
    uploadedAt: new Date().toISOString(),
    campaignId,
  };
  mockStore.addAsset(asset);
  onProgress?.(0);

  const steps = 10;
  for (let i = 1; i <= steps; i++) {
    await delay(STEP_MS);
    const p = (i / steps) * 100;
    mockStore.updateAsset(campaignId, id, { progress: p });
    onProgress?.(p);
  }

  const completed: Asset = {
    ...asset,
    status: "ready",
    progress: 100,
  };
  mockStore.updateAsset(campaignId, id, completed);
  onProgress?.(100);
  return completed;
}
