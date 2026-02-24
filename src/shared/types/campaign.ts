export type CampaignStatus = "draft" | "active" | "paused" | "completed" | "archived";

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  channel: string;
  budget: number;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
  description?: string;
  targetAudience?: string;
}

export interface CampaignOverviewFormData {
  name: string;
  description: string;
  channel: string;
  budget: number;
  startDate: string;
  endDate: string;
  targetAudience: string;
}

export type CampaignSortField =
  | "name"
  | "status"
  | "channel"
  | "budget"
  | "startDate"
  | "createdAt";
export type SortDirection = "asc" | "desc";

export interface CampaignListFilters {
  status: CampaignStatus | "";
  channel: string;
  search: string;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}
