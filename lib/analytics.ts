import { apiFetch } from "./api";

/* ============================================================
   TYPES
============================================================ */

export interface DashboardOverview {
  total_leads: number;
  qualified_leads: number;
  review_leads: number;
  rejected_leads: number;
  emails_found: number;
  running_jobs: number;
}

export interface GrowthPoint {
  date: string;
  count: number;
}

export interface IndustryPoint {
  industry: string;
  count: number;
}

export interface QualificationPoint {
  status: string;
  count: number;
}

export interface Lead {
  id: string;
  business_name: string;
  industry: string | null;
  email: string | null;
  score: number;
  qualification_status: string;
  created_at: string;
}

export interface Job {
  id: string;

  target_url: string;

  status: string;

  created_at: string;

  progress?: number;

  processed_urls?: number;

  total_urls?: number;

  current_url?: string;
}
/* ============================================================
   API
============================================================ */

export function getOverview() {
  return apiFetch<DashboardOverview>("/analytics/overview");
}

export function getGrowth() {
  return apiFetch<GrowthPoint[]>("/analytics/growth");
}

export function getIndustry() {
  return apiFetch<IndustryPoint[]>("/analytics/industry");
}

export function getQualification() {
  return apiFetch<QualificationPoint[]>("/analytics/qualification");
}

export function getRecentLeads() {
  return apiFetch<Lead[]>("/analytics/recent-leads");
}

export function getRecentJobs() {
  return apiFetch<Job[]>("/analytics/recent-jobs");
}