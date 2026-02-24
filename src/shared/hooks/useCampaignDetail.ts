"use client";

import { useState, useCallback, useEffect } from "react";
import { getCampaignById, updateCampaign } from "@/shared/services/campaign.service";
import type { Campaign, CampaignOverviewFormData } from "@/shared/types/campaign";

export function useCampaignDetail(campaignId: string | null) {
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchCampaign = useCallback(async () => {
    if (!campaignId) {
      setCampaign(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCampaignById(campaignId);
      setCampaign(data ?? null);
    } catch (e) {
      setError(e instanceof Error ? e : new Error("Failed to load campaign"));
    } finally {
      setIsLoading(false);
    }
  }, [campaignId]);

  useEffect(() => {
    fetchCampaign();
  }, [fetchCampaign]);

  const saveOverview = useCallback(
    async (payload: CampaignOverviewFormData) => {
      if (!campaignId) return;
      const updated = await updateCampaign(campaignId, payload);
      setCampaign(updated);
    },
    [campaignId]
  );

  return { campaign, isLoading, error, refetch: fetchCampaign, saveOverview };
}
