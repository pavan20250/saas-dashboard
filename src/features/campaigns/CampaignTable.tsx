"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/shared/lib/utils";
import { cn } from "@/shared/lib/utils";
import type { Campaign, CampaignSortField, SortDirection } from "@/shared/types/campaign";

const statusOptions: { value: Campaign["status"]; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
];

const statusBadgeClass: Record<Campaign["status"], string> = {
  draft: "bg-muted text-muted-foreground",
  active: "bg-green-500/15 text-green-700 dark:text-green-400",
  paused: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  completed: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
  archived: "bg-muted text-muted-foreground",
};

export interface CampaignTableProps {
  campaigns: Campaign[];
  sortField: CampaignSortField;
  sortDirection: SortDirection;
  onSort: (field: CampaignSortField) => void;
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onStatusChange: (id: string, status: Campaign["status"]) => void;
}

function SortIcon({ active, direction }: { active: boolean; direction: SortDirection }) {
  if (!active) return <span className="text-muted-foreground">↕</span>;
  return direction === "asc" ? <span>↑</span> : <span>↓</span>;
}

export function CampaignTable({
  campaigns,
  sortField,
  sortDirection,
  onSort,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onStatusChange,
}: CampaignTableProps) {
  const allSelected = campaigns.length > 0 && selectedIds.size === campaigns.length;

  return (
    <div className="min-h-0 flex-1 rounded-lg border border-border bg-card shadow-sm overflow-hidden flex flex-col">
      <div className="min-w-0 overflow-x-auto flex-1">
        <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={allSelected}
                onCheckedChange={onToggleSelectAll}
                aria-label="Select all"
              />
            </TableHead>
            <TableHead>
              <button
                type="button"
                onClick={() => onSort("name")}
                className="flex items-center gap-1 font-medium hover:text-foreground"
              >
                Name
                <SortIcon active={sortField === "name"} direction={sortDirection} />
              </button>
            </TableHead>
            <TableHead>
              <button
                type="button"
                onClick={() => onSort("status")}
                className="flex items-center gap-1 font-medium hover:text-foreground"
              >
                Status
                <SortIcon active={sortField === "status"} direction={sortDirection} />
              </button>
            </TableHead>
            <TableHead>
              <button
                type="button"
                onClick={() => onSort("channel")}
                className="flex items-center gap-1 font-medium hover:text-foreground"
              >
                Channel
                <SortIcon active={sortField === "channel"} direction={sortDirection} />
              </button>
            </TableHead>
            <TableHead className="text-right">
              <button
                type="button"
                onClick={() => onSort("budget")}
                className="flex items-center gap-1 font-medium ml-auto hover:text-foreground"
              >
                Budget
                <SortIcon active={sortField === "budget"} direction={sortDirection} />
              </button>
            </TableHead>
            <TableHead>
              <button
                type="button"
                onClick={() => onSort("startDate")}
                className="flex items-center gap-1 font-medium hover:text-foreground"
              >
                Start
                <SortIcon active={sortField === "startDate"} direction={sortDirection} />
              </button>
            </TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {campaigns.map((c) => (
            <TableRow key={c.id}>
              <TableCell>
                <Checkbox
                  checked={selectedIds.has(c.id)}
                  onCheckedChange={() => onToggleSelect(c.id)}
                  aria-label={`Select ${c.name}`}
                />
              </TableCell>
              <TableCell>
                <Link
                  href={`/dashboard/campaigns/${c.id}`}
                  className="font-medium text-sm hover:underline"
                >
                  {c.name}
                </Link>
              </TableCell>
              <TableCell>
                <Select
                  value={c.status}
                  onValueChange={(v) => onStatusChange(c.id, v as Campaign["status"])}
                >
                  <SelectTrigger
                    size="sm"
                    className={cn(
                      "h-7 w-[100px] border-0 text-xs font-medium",
                      statusBadgeClass[c.status]
                    )}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell className="text-muted-foreground">{c.channel}</TableCell>
              <TableCell className="text-right">{formatCurrency(c.budget)}</TableCell>
              <TableCell className="text-muted-foreground">{formatDate(c.startDate)}</TableCell>
              <TableCell>
                <Link href={`/dashboard/campaigns/${c.id}`}>
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                    View
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      </div>
    </div>
  );
}
