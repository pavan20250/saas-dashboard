"use client";

import { useMemo, useState, useCallback } from "react";
import { OverviewForm } from "./OverviewForm";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useCampaignDetail } from "@/shared/hooks/useCampaignDetail";
import { useUnsavedChanges } from "@/shared/hooks/useUnsavedChanges";
import type { CampaignOverviewFormData } from "@/shared/types/campaign";

export interface OverviewTabProps {
  campaignId: string;
}

export function OverviewTab({ campaignId }: OverviewTabProps) {
  const { campaign, isLoading, error, saveOverview } = useCampaignDetail(campaignId);
  const [unsavedDirty, setUnsavedDirty] = useState(false);

  useUnsavedChanges(unsavedDirty, "You have unsaved changes. Are you sure you want to leave?");

  const initialData = useMemo((): CampaignOverviewFormData | null => {
    if (!campaign) return null;
    return {
      name: campaign.name,
      description: campaign.description ?? "",
      channel: campaign.channel,
      budget: campaign.budget,
      startDate: campaign.startDate,
      endDate: campaign.endDate,
      targetAudience: campaign.targetAudience ?? "",
    };
  }, [campaign]);

  const handleSave = useCallback(
    async (data: CampaignOverviewFormData) => {
      await saveOverview(data);
      setUnsavedDirty(false);
    },
    [saveOverview]
  );

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
        <p className="font-medium">{error.message}</p>
        <Button variant="outline" size="sm" className="mt-2" onClick={() => window.location.reload()}>
          Retry
        </Button>
      </div>
    );
  }

  if (!campaign || !initialData) {
    return <p className="text-muted-foreground">Campaign not found.</p>;
  }

  return (
    <div>
      {unsavedDirty && (
        <p className="mb-4 text-sm text-amber-600 bg-amber-50 px-4 py-2 rounded-lg">
          You have unsaved changes.
        </p>
      )}
      <OverviewForm
        initialData={initialData}
        onSave={handleSave}
        onDirtyChange={setUnsavedDirty}
      />
    </div>
  );
}
