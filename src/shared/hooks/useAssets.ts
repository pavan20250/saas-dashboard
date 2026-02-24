"use client";

import { useState, useCallback, useEffect } from "react";
import { getAssetsByCampaignId, simulateUpload } from "@/shared/services/asset.service";
import type { Asset } from "@/shared/types/asset";

export function useAssets(campaignId: string | null) {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchAssets = useCallback(async () => {
    if (!campaignId) {
      setAssets([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const data = await getAssetsByCampaignId(campaignId);
      setAssets(data);
    } catch (e) {
      setError(e instanceof Error ? e : new Error("Failed to load assets"));
    } finally {
      setIsLoading(false);
    }
  }, [campaignId]);

  useEffect(() => {
    fetchAssets();
  }, [fetchAssets]);

  const upload = useCallback(
    async (fileName: string, fileSize: number, fileType: string) => {
      if (!campaignId) return;
      const asset = await simulateUpload({
        campaignId,
        fileName,
        fileSize,
        fileType,
        onProgress: (progress) => {
          setAssets((prev) => {
            const placeholder: Asset = {
              id: `uploading-${fileName}`,
              name: fileName,
              size: fileSize,
              type: fileType,
              status: "uploading",
              progress,
              uploadedAt: new Date().toISOString(),
              campaignId,
            };
            const existing = prev.find((a) => a.name === fileName && a.status === "uploading");
            if (existing) {
              return prev.map((a) =>
                a.id === existing.id ? { ...a, progress } : a
              );
            }
            return [...prev, placeholder];
          });
        },
      });
      setAssets((prev) => {
        const withoutPlaceholder = prev.filter((a) => a.status !== "uploading" || a.name !== fileName);
        return [...withoutPlaceholder, asset];
      });
      return asset;
    },
    [campaignId]
  );

  return { assets, isLoading, error, refetch: fetchAssets, upload };
}
