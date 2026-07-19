const API_URL =
  process.env.NEXT_PUBLIC_API_URL
  ??
  "http://127.0.0.1:8000/api";


// ============================================================
// OUTREACH STATUS
// ============================================================


export type OutreachStatus =
  | "Not Started"
  | "Approved"
  | "Queued"
  | "Sent"
  | "Contacted"
  | "Replied"
  | "Converted"
  | "Rejected";


// ============================================================
// LEAD
// ============================================================


export type Lead = {

  id: string;


  business_name:
    | string
    | null;


  

  email:
    | string
    | null;


  emails:
    | string[]
    | null;


  phone:
    | string
    | null;


  phones:
    | string[]
    | null;


  website: string;


  domain:
    | string
    | null;


  city:
    | string
    | null;


  country:
    | string
    | null;


  industry:
    | string
    | null;


  description:
    | string
    | null;


  linkedin_url:
    | string
    | null;


  instagram_url:
    | string
    | null;


  facebook_url:
    | string
    | null;


  twitter_url:
    | string
    | null;


  source_url:
    | string
    | null;


  score: number;


  status:
    | string
    | null;


  qualification_status:
    | string
    | null;


  outreach_status:
    OutreachStatus;


  ai_enriched:
    boolean;


  ai_provider:
    | string
    | null;


  ai_model:
    | string
    | null;


  enriched_at:
    | string
    | null;


  scraped_at:
    | string
    | null;


  created_at:
    | string
    | null;

};


// ============================================================
// SCRAPING JOB
// ============================================================


export type ScrapingJob = {

  id: string;


  name?:
    string;


  status:
    string;


  total_urls:
    number;


  processed_urls:
    number;


  successful_urls:
    number;


  failed_urls:
    number;


  current_url:
    | string
    | null;


  fields:
    string[];


  errors:
    Array<{

      url?:
        string;

      error?:
        string;

    }>;


  created_at:
    | string
    | null;


  started_at:
    | string
    | null;


  completed_at:
    | string
    | null;

};


// ============================================================
// CREATE JOB INPUT
// ============================================================


export type CreateScrapingJobInput = {

  urls:
    string[];


  fields:
    string[];

};

export type SaveDiscoveredLeadsResponse = {
  saved: number;
  skipped: number;
  failed: number;
  lead_ids: string[];
  errors: Array<{
    url?: string;
    error?: string;
  }>;
};

// ============================================================
// FASTAPI VALIDATION ERROR
// ============================================================


type FastAPIValidationError = {

  loc?:
    Array<
      string
      |
      number
    >;


  msg?:
    string;


  type?:
    string;

};


type APIErrorResponse = {

  detail?:
    string
    |
    FastAPIValidationError[];


  message?:
    string;

};


// ============================================================
// FORMAT API ERROR
// ============================================================


function formatAPIError(
  data:
    APIErrorResponse
    |
    null,

  fallback:
    string

): string {


  if (!data) {

    return fallback;

  }


  if (
    typeof data.detail
    ===
    "string"
  ) {

    return data.detail;

  }


  if (
    Array.isArray(
      data.detail
    )
  ) {

    return data.detail
      .map(
        (error) => {

          const location =
            error.loc
              ?.join(
                "."
              );


          if (
            location
            &&
            error.msg
          ) {

            return (
              `${location}: `
              +
              error.msg
            );

          }


          return (
            error.msg
            ??
            "Validation error"
          );

        }
      )
      .join(
        "; "
      );

  }


  if (
    data.message
  ) {

    return data.message;

  }


  return fallback;

}

// ============================================================
// DISCOVERY
// ============================================================


export type DiscoverySource =
  | "web"
  | "instagram"
  | "linkedin"
  | "youtube";


export type DiscoveryRequest = {

  source:
    DiscoverySource;

  keywords:
    string;

  location:
    string;

  limit:
    number;

};


export type DiscoveryResult = {

  title:
    string;

  url:
    string;

  description:
    | string
    | null;

  source:
    DiscoverySource;

  domain:
    | string
    | null;

  is_business_website:
    boolean;

  can_scrape_directly:
    boolean;

};


export type DiscoveryResponse = {

  query:
    string;

  source:
    DiscoverySource;

  total_results:
    number;

  results:
    DiscoveryResult[];

};

// ============================================================
// SAVE DISCOVERED LEADS
// ============================================================

export async function saveDiscoveredLeads(
  leads: DiscoveryResult[]
): Promise<SaveDiscoveredLeadsResponse> {
  return apiFetch<SaveDiscoveredLeadsResponse>(
    "/discovery/save",
    {
      method: "POST",

      body: JSON.stringify({
        leads,
      }),
    }
  );
}

// ============================================================
// INTERNAL FETCH HELPER
// ============================================================


export async function apiFetch<T>(
  endpoint:
    string,

  options?:
    RequestInit

): Promise<T> {


  const response =
    await fetch(

      `${API_URL}${endpoint}`,

      {

        ...options,


        headers: {

          "Content-Type":
            "application/json",


          ...options
            ?.headers,

        },

      }

    );


  // ==========================================================
  // ERROR RESPONSE
  // ==========================================================


  if (
    !response.ok
  ) {

    const fallback =
      (
        `API request failed `
        +
        `with status `
        +
        `${response.status}`
      );


    let errorData:
      APIErrorResponse
      |
      null
      =
      null;


    try {

      errorData =
        await response.json();

    } catch {

      // The response was not JSON.

    }


    console.error(
      "[API ERROR]",
      {
        endpoint,
        status:
          response.status,
        data:
          errorData,
      }
    );


    throw new Error(

      formatAPIError(
        errorData,
        fallback
      )

    );

  }


  // ==========================================================
  // SUCCESS RESPONSE
  // ==========================================================


  return (
    response.json()
  );

}


// ============================================================
// LEADS
// ============================================================


export async function getLeads():
Promise<Lead[]> {


  return (

    apiFetch<Lead[]>(

      "/leads",

      {

        cache:
          "no-store",

      }

    )

  );

}


export async function getLead(
  leadId:
    string

): Promise<Lead> {


  return (

    apiFetch<Lead>(

      `/leads/${leadId}`,

      {

        cache:
          "no-store",

      }

    )

  );

}


export async function updateLeadStatus(

  leadId:
    string,

  outreachStatus:
    OutreachStatus

): Promise<Lead> {


  return (

    apiFetch<Lead>(

      `/leads/${leadId}/status`,

      {

        method:
          "PATCH",


        body:
          JSON.stringify({

            outreach_status:
              outreachStatus,

          }),

      }

    )

  );

}

// ============================================================
// DELETE LEAD
// ============================================================

export async function deleteLead(
  leadId: string,
): Promise<{
  success: boolean;
  message: string;
}> {
  return apiFetch<{
    success: boolean;
    message: string;
  }>(
    `/leads/${leadId}`,
    {
      method: "DELETE",
    },
  );
}

// ============================================================
// JOBS
// ============================================================


export async function getJobs():
Promise<ScrapingJob[]> {


  return (

    apiFetch<ScrapingJob[]>(

      "/jobs",

      {

        cache:
          "no-store",

      }

    )

  );

}


export async function createScrapingJob(

  input:
    CreateScrapingJobInput

): Promise<ScrapingJob> {


  // Explicit payload creation prevents
  // accidental malformed requests.

  const payload:
    CreateScrapingJobInput
    =
    {

      urls:
        input.urls,

      fields:
        input.fields,

    };


  console.log(
    "[API] POST /jobs",
    payload
  );


  return (

    apiFetch<ScrapingJob>(

      "/jobs",

      {

        method:
          "POST",


        body:
          JSON.stringify(
            payload
          ),

      }

    )

  );

}

// ============================================================
// DISCOVERY
// ============================================================


export async function discoverLeads(

  input:
    DiscoveryRequest

): Promise<DiscoveryResponse> {


  return (

    apiFetch<DiscoveryResponse>(

      "/discovery",

      {

        method:
          "POST",


        body:
          JSON.stringify(
            input
          ),

      }

    )

  );

}

// ============================================================
// AI LEAD SEARCH
// ============================================================


export type CreateLeadSearchInput = {

  industry:
    string;


  location?:
    string;


  keywords?:
    string;


  max_results:
    number;


  target_service:
    string;

};


// ============================================================
// AI LEAD SEARCH JOB
// ============================================================


export type LeadSearchJob = {

  id:
    string;


  name:
    string;


  status:
    | "Queued"
    | "Discovering"
    | "Scraping"
    | "Completed"
    | "Failed";


  industry:
    string;


  location:
    | string
    | null;


  keywords:
    | string
    | null;


  target_service:
    string;


  max_results:
    number;


  generated_queries:
    string[];


  discovered_urls:
    number;


  unique_urls:
    number;


  total_urls:
    number;


  processed_urls:
    number;


  successful_urls:
    number;


  failed_urls:
    number;


  qualified_leads:
    number;


  review_leads:
    number;


  unqualified_leads:
    number;


  current_url:
    | string
    | null;


  errors:
    Array<{

      url?:
        string;

      error?:
        string;

    }>;


  created_at:
    | string
    | null;


  started_at:
    | string
    | null;


  completed_at:
    | string
    | null;

};


// ============================================================
// CREATE AI LEAD SEARCH
// ============================================================


export async function createLeadSearch(

  input:
    CreateLeadSearchInput

): Promise<LeadSearchJob> {


  return (

    apiFetch<LeadSearchJob>(

      "/lead-search",

      {

        method:
          "POST",


        body:
          JSON.stringify(
            input
          ),

      }

    )

  );

}


// ============================================================
// GET AI LEAD SEARCH JOB
// ============================================================


export async function getLeadSearch(

  jobId:
    string

): Promise<LeadSearchJob> {


  return (

    apiFetch<LeadSearchJob>(

      `/lead-search/${jobId}`,

      {

        cache:
          "no-store",

      }

    )

  );

}


// ============================================================
// GET ALL AI LEAD SEARCH JOBS
// ============================================================


export async function getLeadSearches():
Promise<LeadSearchJob[]> {


  return (

    apiFetch<LeadSearchJob[]>(

      "/lead-search",

      {

        cache:
          "no-store",

      }

    )

  );

}
// ============================================================
// EXPORT
// ============================================================


export function getLeadsExportUrl():
string {


  return (

    `${API_URL}/leads/export/csv`

  );

}