"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckIcon, XIcon } from "lucide-react";
import type { CampaignStatus } from "@/shared/types/campaign";

export interface BulkActionsBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBulkStatusChange: (status: CampaignStatus) => void;
}

const statusOptions: { value: CampaignStatus; label: string }[] = [
  { value: "active", label: "Activate" },
  { value: "paused", label: "Pause" },
  { value: "completed", label: "Complete" },
  { value: "archived", label: "Archive" },
];

export function BulkActionsBar({
  selectedCount,
  onClearSelection,
  onBulkStatusChange,
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardContent className="py-2 px-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="flex size-6 items-center justify-center rounded-full bg-primary/10">
              <CheckIcon className="size-3 text-primary" />
            </div>
            <span className="text-xs font-medium text-foreground">
              {selectedCount} selected
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((opt) => (
              <Button
                key={opt.value}
                variant="secondary"
                size="sm"
                onClick={() => onBulkStatusChange(opt.value)}
              >
                {opt.label}
              </Button>
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            className="ml-auto gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <XIcon className="size-3.5" />
            Clear selection
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
