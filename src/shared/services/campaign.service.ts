import { mockStore } from "@/core/mock-data/store";
import { delay, maybeFail } from "@/shared/lib/delay";
import type {
  Campaign,
  CampaignListFilters,
  CampaignSortField,
  SortDirection,
  CampaignOverviewFormData,
} from "@/shared/types/campaign";
import type { PaginationState } from "@/shared/types/campaign";

const LIST_DELAY_MS = 400;
const MUTATE_DELAY_MS = 300;
const FAIL_RATE = 0;

export interface ListCampaignsParams {
  filters: CampaignListFilters;
  sortField: CampaignSortField;
  sortDirection: SortDirection;
  page: number;
  pageSize: number;
}

export interface ListCampaignsResult {
  data: Campaign[];
  pagination: PaginationState;
}

export async function listCampaigns(params: ListCampaignsParams): Promise<ListCampaignsResult> {
  await delay(LIST_DELAY_MS);
  maybeFail(FAIL_RATE, "Failed to load campaigns");

  let list = mockStore.getCampaigns();

  const { filters, sortField, sortDirection, page, pageSize } = params;

  if (filters.search.trim()) {
    const q = filters.search.toLowerCase();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.channel.toLowerCase().includes(q) ||
        (c.description?.toLowerCase().includes(q) ?? false)
    );
  }
  if (filters.status) {
    list = list.filter((c) => c.status === filters.status);
  }
  if (filters.channel.trim()) {
    list = list.filter((c) => c.channel === filters.channel);
  }

  const compare = (a: Campaign, b: Campaign): number => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (typeof aVal === "string" && typeof bVal === "string")
      return aVal.localeCompare(bVal);
    if (typeof aVal === "number" && typeof bVal === "number") return aVal - bVal;
    return String(aVal).localeCompare(String(bVal));
  };
  list = [...list].sort((a, b) => {
    const diff = compare(a, b);
    return sortDirection === "asc" ? diff : -diff;
  });

  const total = list.length;
  const start = (page - 1) * pageSize;
  const data = list.slice(start, start + pageSize);

  return {
    data,
    pagination: { page, pageSize, total },
  };
}

export async function getCampaignById(id: string): Promise<Campaign | null> {
  await delay(LIST_DELAY_MS);
  maybeFail(FAIL_RATE, "Failed to load campaign");
  return mockStore.getCampaign(id) ?? null;
}

export async function updateCampaign(
  id: string,
  payload: Partial<CampaignOverviewFormData>
): Promise<Campaign> {
  await delay(MUTATE_DELAY_MS);
  maybeFail(FAIL_RATE, "Failed to update campaign");

  const existing = mockStore.getCampaign(id);
  if (!existing) throw new Error("Campaign not found");

  const updated: Campaign = {
    ...existing,
    ...payload,
    id: existing.id,
    updatedAt: new Date().toISOString(),
  };
  mockStore.setCampaign(updated);
  return updated;
}

export async function updateCampaignStatus(
  id: string,
  status: Campaign["status"]
): Promise<Campaign> {
  await delay(MUTATE_DELAY_MS);
  maybeFail(FAIL_RATE, "Failed to update status");

  const existing = mockStore.getCampaign(id);
  if (!existing) throw new Error("Campaign not found");

  mockStore.updateCampaignStatus(id, status);
  return mockStore.getCampaign(id)!;
}

export async function bulkUpdateCampaignStatus(
  ids: string[],
  status: Campaign["status"]
): Promise<{ success: string[]; failed: string[] }> {
  await delay(MUTATE_DELAY_MS);
  maybeFail(FAIL_RATE, "Bulk update failed");

  const success: string[] = [];
  const failed: string[] = [];
  for (const id of ids) {
    try {
      const c = mockStore.getCampaign(id);
      if (c) {
        mockStore.updateCampaignStatus(id, status);
        success.push(id);
      } else {
        failed.push(id);
      }
    } catch {
      failed.push(id);
    }
  }
  return { success, failed };
}
