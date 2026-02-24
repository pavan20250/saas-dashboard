"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { useDebounce } from "./useDebounce";
import {
  listCampaigns,
  updateCampaignStatus,
  bulkUpdateCampaignStatus,
} from "@/shared/services/campaign.service";
import type {
  Campaign,
  CampaignListFilters,
  CampaignSortField,
  SortDirection,
} from "@/shared/types/campaign";

const DEFAULT_PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 300;

export function useCampaignList() {
  const [filters, setFilters] = useState<CampaignListFilters>({
    status: "",
    channel: "",
    search: "",
  });
  const [sortField, setSortField] = useState<CampaignSortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);

  const debouncedSearch = useDebounce(filters.search, SEARCH_DEBOUNCE_MS);

  const [data, setData] = useState<Campaign[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    total: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [optimisticStatus, setOptimisticStatus] = useState<Map<string, Campaign["status"]>>(new Map());

  const fetchList = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await listCampaigns({
        filters: { ...filters, search: debouncedSearch },
        sortField,
        sortDirection,
        page,
        pageSize,
      });
      setData(result.data);
      setPagination(result.pagination);
    } catch (e) {
      setError(e instanceof Error ? e : new Error("Failed to load campaigns"));
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, filters, sortField, sortDirection, page, pageSize]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const updateFilters = useCallback((updates: Partial<CampaignListFilters>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
    setPage(1);
  }, []);

  const setSort = useCallback((field: CampaignSortField) => {
    setSortField((prev) => {
      const next = field;
      setSortDirection((dir) => (prev === next && dir === "asc" ? "desc" : "asc"));
      return next;
    });
    setPage(1);
  }, []);

  const toggleSort = useCallback((field: CampaignSortField) => {
    setSortField(field);
    setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    setPage(1);
  }, []);

  const toggleSelection = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) => {
      if (prev.size === data.length) return new Set();
      return new Set(data.map((c) => c.id));
    });
  }, [data]);

  const updateStatus = useCallback(async (id: string, status: Campaign["status"]) => {
    setOptimisticStatus((prev) => new Map(prev).set(id, status));
    setData((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
    try {
      await updateCampaignStatus(id, status);
    } catch (e) {
      setOptimisticStatus((prev) => {
        const next = new Map(prev);
        next.delete(id);
        return next;
      });
      setError(e instanceof Error ? e : new Error("Update failed"));
      await fetchList();
    } finally {
      setOptimisticStatus((prev) => {
        const next = new Map(prev);
        next.delete(id);
        return next;
      });
    }
  }, [fetchList]);

  const bulkStatusUpdate = useCallback(
    async (status: Campaign["status"]) => {
      const ids = Array.from(selectedIds);
      if (ids.length === 0) return;
      ids.forEach((id) => setOptimisticStatus((prev) => new Map(prev).set(id, status)));
      setData((prev) =>
        prev.map((c) => (selectedIds.has(c.id) ? { ...c, status } : c))
      );
      setSelectedIds(new Set());
      try {
        await bulkUpdateCampaignStatus(ids, status);
      } catch (e) {
        setError(e instanceof Error ? e : new Error("Bulk update failed"));
        await fetchList();
      } finally {
        setOptimisticStatus(new Map());
      }
    },
    [selectedIds, fetchList]
  );
  const clearSelection = useCallback(() => setSelectedIds(new Set()), []);

  const displayData = useMemo(() => {
    return data.map((c) => ({
      ...c,
      status: optimisticStatus.get(c.id) ?? c.status,
    }));
  }, [data, optimisticStatus]);

  return {
    campaigns: displayData,
    pagination,
    isLoading,
    error,
    filters,
    sortField,
    sortDirection,
    selectedIds,
    updateFilters,
    setSort,
    toggleSort,
    setPage,
    toggleSelection,
    toggleSelectAll,
    updateStatus,
    bulkStatusUpdate,
    clearSelection,
    refetch: fetchList,
  };
}
