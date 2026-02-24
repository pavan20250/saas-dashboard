"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FormInput } from "@/components/ui/form-input";
import { FormSelect } from "@/components/ui/form-select";
import type { CampaignListFilters as Filters } from "@/shared/types/campaign";

const ALL_STATUS = "__all__";
const ALL_CHANNEL = "__all__";

const statusOptions = [
  { value: ALL_STATUS, label: "All statuses" },
  { value: "draft", label: "Draft" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
];

const channelOptions = [
  { value: ALL_CHANNEL, label: "All channels" },
  { value: "Email", label: "Email" },
  { value: "Social", label: "Social" },
  { value: "Display", label: "Display" },
  { value: "Search", label: "Search" },
  { value: "Video", label: "Video" },
];

export interface CampaignFiltersProps {
  filters: Filters;
  onFiltersChange: (updates: Partial<Filters>) => void;
}

export function CampaignFilters({ filters, onFiltersChange }: CampaignFiltersProps) {
  return (
    <Card>
      <CardContent>
        <div className="flex flex-wrap items-end gap-3">
          <div className=" flex-1">
            <FormInput
              label="Search"
              placeholder="Search campaigns..."
              value={filters.search}
              onChange={(e) => onFiltersChange({ search: e.target.value })}
            />
          </div>
          <div className="w-[200px]">
            <FormSelect
              label="Status"
              options={statusOptions}
              value={filters.status === "" ? ALL_STATUS : filters.status}
              onValueChange={(v) =>
                onFiltersChange({ status: (v === ALL_STATUS ? "" : v) as Filters["status"] })
              }
            />
          </div>
          <div className="w-[200px]">
            <FormSelect
              label="Channel"
              options={channelOptions}
              value={filters.channel === "" ? ALL_CHANNEL : filters.channel}
              onValueChange={(v) => onFiltersChange({ channel: v === ALL_CHANNEL ? "" : v })}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
