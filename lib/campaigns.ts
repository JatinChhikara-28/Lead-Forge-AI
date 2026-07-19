import { apiFetch } from "@/lib/api";

export interface Campaign {
  id: string;
  name: string;
  description?: string;
  channel: string;
  status: string;

  lead_count: number;
  sent_count: number;
  open_count: number;
  reply_count: number;
  click_count: number;

  created_at: string;
  updated_at: string;
}

export interface CampaignSummary {
  total_campaigns: number;
  running: number;
  draft: number;
  paused: number;
  completed: number;
  total_leads: number;
  emails_sent: number;
  opens: number;
  replies: number;
}

export const getCampaigns = () =>
  apiFetch<Campaign[]>("/campaigns");

export const getCampaignSummary = () =>
  apiFetch<CampaignSummary>("/campaigns/summary");

export const createCampaign = (data: Partial<Campaign>) =>
  apiFetch<Campaign>("/campaigns", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateCampaign = (
  id: string,
  data: Partial<Campaign>
) =>
  apiFetch<Campaign>(`/campaigns/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deleteCampaign = (id: string) =>
  apiFetch(`/campaigns/${id}`, {
    method: "DELETE",
  });