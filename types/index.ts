export type LeadStatus =
  | "New"
  | "Qualified"
  | "Contacted"
  | "Replied"
  | "Interested";


export interface Lead {
  id: string;

  business_name: string | null;
  contact_name: string | null;

  email: string | null;
  emails: string[];

  phone: string | null;
  phones: string[];

  website: string;

  city: string | null;
  country: string | null;
  industry: string | null;

  description: string | null;

  linkedin_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  twitter_url: string | null;

  source_url: string;

  score: number;
  status: LeadStatus;

  scraped_at: string;
}


export type JobStatus =
  | "Queued"
  | "Running"
  | "Completed"
  | "Failed";


export interface ScrapingJob {
  id: string;

  name?: string;
  status: string;

  total_urls: number;
  processed_urls: number;

  successful_urls: number;
  failed_urls: number;

  current_url: string | null;
  fields: string[];
  errors: Array<{ url?: string; error?: string }>;

  created_at: string | null;
  started_at: string | null;
  completed_at: string | null;
}