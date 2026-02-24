"use client";

import { CampaignFilters } from "./CampaignFilters";
import { CampaignTable } from "./CampaignTable";
import { BulkActionsBar } from "./BulkActionsBar";
import { CampaignPagination } from "./CampaignPagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, SearchIcon, AlertCircleIcon } from "lucide-react";
import { useCampaignList } from "@/shared/hooks/useCampaignList";

export function CampaignListPage() {
  const {
    campaigns,
    pagination,
    isLoading,
    error,
    filters,
    sortField,
    sortDirection,
    selectedIds,
    updateFilters,
    toggleSort,
    setPage,
    toggleSelection,
    toggleSelectAll,
    updateStatus,
    bulkStatusUpdate,
    clearSelection,
    refetch,
  } = useCampaignList();

  if (error) {
    return (
      <Card className="border-destructive/30 bg-destructive/5">
        <CardContent className="flex flex-col gap-2 pt-3 pb-3">
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircleIcon className="size-5 shrink-0" />
            <p className="font-medium">{error.message}</p>
          </div>
          <Button variant="outline" size="sm" className="w-fit" onClick={refetch}>
            Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex min-h-full flex-col gap-3">
      <CampaignFilters filters={filters} onFiltersChange={updateFilters} />

      {selectedIds.size > 0 && (
        <BulkActionsBar
          selectedCount={selectedIds.size}
          onClearSelection={clearSelection}
          onBulkStatusChange={bulkStatusUpdate}
        />
      )}

      {isLoading ? (
        <Card className="flex-1 min-h-[200px]">
          <CardContent className="flex flex-col items-center justify-center py-8">
            <Loader2 className="size-8 animate-spin text-muted-foreground" />
            <p className="mt-2 text-xs text-muted-foreground">Loading campaigns…</p>
          </CardContent>
        </Card>
      ) : campaigns.length === 0 ? (
        <Card className="flex-1 min-h-[200px]">
          <CardContent className="flex flex-col items-center justify-center py-8 text-center">
            <div className="flex size-10 items-center justify-center rounded-full bg-muted">
              <SearchIcon className="size-5 text-muted-foreground" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-foreground">No campaigns found</h3>
            <p className="mt-1 max-w-sm text-xs text-muted-foreground">
              No campaigns match your filters. Try changing the search or filters.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col gap-2">
          <div className="min-h-0 min-w-0 flex-1 overflow-auto">
            <CampaignTable
            campaigns={campaigns}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={toggleSort}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelection}
            onToggleSelectAll={toggleSelectAll}
            onStatusChange={updateStatus}
            />
          </div>
          <CampaignPagination
            page={pagination.page}
            pageSize={pagination.pageSize}
            total={pagination.total}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
