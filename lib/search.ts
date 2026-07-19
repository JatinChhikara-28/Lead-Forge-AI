import { apiFetch } from "./api";

export interface SearchLead {
  id: string;
  business_name: string;
  email: string | null;
  industry: string | null;
}

export interface SearchJob {
  id: string;
  name: string;
  status: string;
}

export interface SearchCampaign {
  id: string;
  name: string;
  status: string;
}

export interface GlobalSearchResponse {
  leads: SearchLead[];
  jobs: SearchJob[];
  campaigns: SearchCampaign[];
}

export async function searchGlobal(
  query: string,
): Promise<GlobalSearchResponse> {
  if (!query.trim()) {
    return {
      leads: [],
      jobs: [],
      campaigns: [],
    };
  }

  return apiFetch<GlobalSearchResponse>(
    `/search?q=${encodeURIComponent(query)}`,
    {
      cache: "no-store",
    },
  );
}
