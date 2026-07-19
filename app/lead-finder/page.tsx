"use client";

import { useEffect, useMemo, useState } from "react";

import {
  Building2,
  CheckCircle2,
  CircleAlert,
  Globe2,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Card } from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { PageHeader } from "@/components/ui/page-header";

import { createLeadSearch, getLeadSearch } from "@/lib/api";

import type { LeadSearchJob } from "@/lib/api";

// ============================================================
// SERVICES
// ============================================================

const services = [
  "Video Editing",

  "3D / CGI",

  "Web Development",

  "AI Automation",
];

// ============================================================
// PAGE
// ============================================================

export default function LeadFinderPage() {
  // ==========================================================
  // FORM STATE
  // ==========================================================

  const [industry, setIndustry] = useState("");

  const [location, setLocation] = useState("");

  const [keywords, setKeywords] = useState("");

  const [maxResults, setMaxResults] = useState(20);

  const [targetService, setTargetService] = useState("Video Editing");

  // ==========================================================
  // JOB STATE
  // ==========================================================

  const [job, setJob] = useState<LeadSearchJob | null>(null);

  const [creating, setCreating] = useState(false);

  const [error, setError] = useState<string | null>(null);

  // ==========================================================
  // JOB STATUS
  // ==========================================================

  const jobRunning =
    job?.status === "Queued" ||
    job?.status === "Discovering" ||
    job?.status === "Scraping";

  // ==========================================================
  // POLL ACTIVE JOB
  // ==========================================================

  useEffect(() => {
    if (!job || !jobRunning) {
      return;
    }

    const interval = window.setInterval(
      async () => {
        try {
          const updatedJob = await getLeadSearch(job.id);

          setJob(updatedJob);
        } catch (pollError) {
          console.error(
            "[LEAD SEARCH] " + "Polling failed:",

            pollError,
          );
        }
      },

      2000,
    );

    return () => {
      window.clearInterval(interval);
    };
  }, [job, jobRunning]);

  // ==========================================================
  // PROGRESS
  // ==========================================================

  const progress = useMemo(() => {
    if (!job) {
      return 0;
    }

    if (job.status === "Completed") {
      return 100;
    }

    if (job.status === "Discovering") {
      return 15;
    }

    if (job.status === "Scraping") {
      if (job.total_urls <= 0) {
        return 25;
      }

      const scrapingProgress = job.processed_urls / job.total_urls;

      return Math.min(
        99,

        Math.round(25 + scrapingProgress * 74),
      );
    }

    return 5;
  }, [job]);

  // ==========================================================
  // CREATE LEAD SEARCH
  // ==========================================================

  async function findLeads() {
    if (!industry.trim()) {
      setError("Enter an industry or niche.");

      return;
    }

    if (!targetService.trim()) {
      setError("Select a target service.");

      return;
    }

    try {
      setCreating(true);

      setError(null);

      setJob(null);

      const createdJob = await createLeadSearch({
        industry: industry.trim(),

        location: location.trim() || undefined,

        keywords: keywords.trim() || undefined,

        max_results: maxResults,

        target_service: targetService,
      });

      setJob(createdJob);
    } catch (requestError) {
      console.error(
        "[LEAD SEARCH] " + "Could not create job:",

        requestError,
      );

      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not start " + "AI Lead Search.",
      );
    } finally {
      setCreating(false);
    }
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div
      className="
        space-y-8
      "
    >
      <PageHeader
        title="
          AI Lead Finder
        "
        description="
          Discover businesses matching
          your ideal customer profile.
        "
      />

      {/* ==================================================== */}
      {/* ERROR */}
      {/* ==================================================== */}

      {error && (
        <div
          className="
            rounded-xl
            border
            border-red-500/20
            bg-red-500/10
            p-4
            text-sm
            text-red-400
          "
        >
          {error}
        </div>
      )}

      {/* ==================================================== */}
      {/* MAIN GRID */}
      {/* ==================================================== */}

      <div
        className="
          grid
          gap-6
          xl:grid-cols-[1fr_380px]
        "
      >
        {/* ================================================== */}
        {/* TARGET FORM */}
        {/* ================================================== */}

        <Card
          className="
            p-6
          "
        >
          <div
            className="
              flex
              items-center
              gap-3
            "
          >
            <div
              className="
                flex
                size-10
                items-center
                justify-center
                rounded-xl
                bg-violet-500/10
              "
            >
              <Sparkles
                className="
                  size-5
                  text-violet-400
                "
              />
            </div>

            <div>
              <h2
                className="
                  font-medium
                  text-white
                "
              >
                Define your target
              </h2>

              <p
                className="
                  text-sm
                  text-zinc-600
                "
              >
                AI-powered discovery finds and processes relevant businesses.
              </p>
            </div>
          </div>

          <div
            className="
              mt-8
              grid
              gap-5
              md:grid-cols-2
            "
          >
            {/* INDUSTRY */}

            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  text-zinc-400
                "
              >
                Industry / Niche
              </label>

              <Input
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
                placeholder="
                  e.g. SaaS,
                  DTC brands,
                  dentists
                "
                disabled={jobRunning}
              />
            </div>

            {/* LOCATION */}

            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  text-zinc-400
                "
              >
                Location
              </label>

              <Input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="
                  e.g. Delhi, India
                "
                disabled={jobRunning}
              />
            </div>

            {/* KEYWORDS */}

            <div
              className="
                md:col-span-2
              "
            >
              <label
                className="
                  mb-2
                  block
                  text-sm
                  text-zinc-400
                "
              >
                Keywords
              </label>

              <Input
                value={keywords}
                onChange={(event) => setKeywords(event.target.value)}
                placeholder="
                  e.g. B2B,
                  startup,
                  recently funded
                "
                disabled={jobRunning}
              />
            </div>

            {/* MAX RESULTS */}

            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  text-zinc-400
                "
              >
                Maximum results
              </label>

              <Input
                type="
                  number
                "
                value={maxResults}
                min={1}
                max={1000}
                disabled={jobRunning}
                onChange={(event) => {
                  const value = Number(event.target.value);

                  setMaxResults(
                    Math.min(
                      1000,

                      Math.max(
                        1,

                        value || 1,
                      ),
                    ),
                  );
                }}
              />
            </div>

            {/* TARGET SERVICE */}

            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  text-zinc-400
                "
              >
                Target service
              </label>

              <select
                value={targetService}
                onChange={(event) => setTargetService(event.target.value)}
                disabled={jobRunning}
                className="
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-white/10
                  bg-white/[0.035]
                  px-4
                  text-sm
                  text-white
                  outline-none
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                {services.map((service) => (
                  <option
                    key={service}
                    value={service}
                    className="
                        bg-zinc-900
                      "
                  >
                    {service}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button
            type="button"
            size="lg"
            onClick={findLeads}
            disabled={creating || jobRunning}
            className="
    mt-8
    inline-flex
    h-12
    min-w-[170px]
    items-center
    justify-center
    gap-2
    rounded-xl
    bg-gradient-to-r
    from-violet-600
    to-purple-600
    px-6
    text-sm
    font-semibold
    text-white
    shadow-lg
    shadow-violet-950/30
    transition-all
    duration-200
    hover:from-violet-500
    hover:to-purple-500
    hover:shadow-violet-900/40
    active:scale-[0.98]
    disabled:cursor-not-allowed
    disabled:opacity-60
    disabled:hover:from-violet-600
    disabled:hover:to-purple-600
  "
          >
            {creating || jobRunning ? (
              <Loader2
                className="
        size-4
        shrink-0
        animate-spin
      "
              />
            ) : (
              <Search
                className="
        size-4
        shrink-0
      "
              />
            )}

            <span className="whitespace-nowrap">
              {creating
                ? "Starting search..."
                : jobRunning
                  ? "Lead search running..."
                  : "Find Leads"}
            </span>
          </Button>
        </Card>

        {/* ================================================== */}
        {/* HOW IT WORKS */}
        {/* ================================================== */}

        <Card
          className="
            p-6
          "
        >
          <h3
            className="
              font-medium
              text-white
            "
          >
            How discovery works
          </h3>

          <div
            className="
              mt-6
              space-y-6
            "
          >
            <Step
              number="
                01
              "
              icon={Search}
              title="
                Discover
              "
              description="
                Search queries find
                matching company websites.
              "
            />

            <Step
              number="
                02
              "
              icon={Globe2}
              title="
                Scrape
              "
              description="
                The scraper extracts
                business and contact data.
              "
            />

            <Step
              number="
                03
              "
              icon={Building2}
              title="
                Qualify
              "
              description="
                AI enriches and scores
                each discovered lead.
              "
            />
          </div>
        </Card>
      </div>

      {/* ==================================================== */}
      {/* JOB PROGRESS */}
      {/* ==================================================== */}

      {job && <LeadSearchProgress job={job} progress={progress} />}
    </div>
  );
}

// ============================================================
// PROGRESS COMPONENT
// ============================================================

function LeadSearchProgress({
  job,

  progress,
}: {
  job: LeadSearchJob;

  progress: number;
}) {
  return (
    <Card
      className="
        p-6
      "
    >
      <div
        className="
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-start
          sm:justify-between
        "
      >
        <div>
          <p
            className="
              text-xs
              uppercase
              tracking-[0.18em]
              text-zinc-600
            "
          >
            AI Lead Search
          </p>

          <h2
            className="
              mt-2
              text-xl
              font-semibold
              text-white
            "
          >
            {job.industry}

            {job.location ? ` · ${job.location}` : ""}
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-zinc-500
            "
          >
            Target service:{" "}
            <span
              className="
                text-violet-400
              "
            >
              {job.target_service}
            </span>
          </p>
        </div>

        <StatusBadge status={job.status} />
      </div>

      {/* PROGRESS BAR */}

      <div
        className="
          mt-6
        "
      >
        <div
          className="
            mb-2
            flex
            items-center
            justify-between
            text-sm
          "
        >
          <span
            className="
              text-zinc-500
            "
          >
            Overall progress
          </span>

          <span
            className="
              text-white
            "
          >
            {progress}%
          </span>
        </div>

        <div
          className="
            h-2
            overflow-hidden
            rounded-full
            bg-white/[0.06]
          "
        >
          <div
            className="
              h-full
              rounded-full
              bg-violet-500
              transition-all
              duration-500
            "
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>

      {/* STATS */}

      <div
        className="
          mt-6
          grid
          gap-4
          sm:grid-cols-2
          xl:grid-cols-4
        "
      >
        <Stat
          label="
            Discovered
          "
          value={job.discovered_urls}
        />

        <Stat
          label="
            Candidates
          "
          value={job.total_urls}
        />

        <Stat
          label="
            Processed
          "
          value={job.processed_urls}
        />

        <Stat
          label="
            Successful
          "
          value={job.successful_urls}
        />
      </div>

      {/* QUALIFICATION */}

      <div
        className="
          mt-4
          grid
          gap-4
          sm:grid-cols-3
        "
      >
        <Stat
          label="
            Qualified
          "
          value={job.qualified_leads}
        />

        <Stat
          label="
            Review
          "
          value={job.review_leads}
        />

        <Stat
          label="
            Unqualified
          "
          value={job.unqualified_leads}
        />
      </div>

      {/* CURRENT URL */}

      {job.current_url && (
        <div
          className="
            mt-6
            rounded-xl
            border
            border-white/10
            bg-black/20
            p-4
          "
        >
          <p
            className="
              text-xs
              uppercase
              tracking-wide
              text-zinc-600
            "
          >
            Currently processing
          </p>

          <p
            className="
              mt-2
              truncate
              text-sm
              text-zinc-300
            "
          >
            {job.current_url}
          </p>
        </div>
      )}

      {/* COMPLETED */}

      {job.status === "Completed" && (
        <div
          className="
            mt-6
            flex
            items-center
            gap-3
            rounded-xl
            border
            border-emerald-500/20
            bg-emerald-500/10
            p-4
          "
        >
          <CheckCircle2
            className="
              size-5
              text-emerald-400
            "
          />

          <p
            className="
              text-sm
              text-emerald-300
            "
          >
            Lead search completed. {job.successful_urls} leads were successfully
            processed.
          </p>
        </div>
      )}

      {/* FAILED */}

      {job.status === "Failed" && (
        <div
          className="
            mt-6
            flex
            items-start
            gap-3
            rounded-xl
            border
            border-red-500/20
            bg-red-500/10
            p-4
          "
        >
          <CircleAlert
            className="
              mt-0.5
              size-5
              shrink-0
              text-red-400
            "
          />

          <div>
            <p
              className="
                text-sm
                font-medium
                text-red-300
              "
            >
              Lead search failed.
            </p>

            {job.errors[0]?.error && (
              <p
                className="
                    mt-1
                    text-sm
                    text-red-400
                  "
              >
                {job.errors[0].error}
              </p>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

// ============================================================
// STAT COMPONENT
// ============================================================

function Stat({
  label,

  value,
}: {
  label: string;

  value: number;
}) {
  return (
    <div
      className="
        rounded-xl
        border
        border-white/10
        bg-white/[0.025]
        p-4
      "
    >
      <p
        className="
          text-xs
          uppercase
          tracking-wide
          text-zinc-600
        "
      >
        {label}
      </p>

      <p
        className="
          mt-2
          text-2xl
          font-semibold
          text-white
        "
      >
        {value}
      </p>
    </div>
  );
}

// ============================================================
// STATUS BADGE
// ============================================================

function StatusBadge({ status }: { status: LeadSearchJob["status"] }) {
  const running =
    status === "Queued" || status === "Discovering" || status === "Scraping";

  return (
    <div
      className={
        status === "Completed"
          ? `
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-emerald-500/10
            px-3
            py-1.5
            text-sm
            text-emerald-400
          `
          : status === "Failed"
            ? `
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-red-500/10
              px-3
              py-1.5
              text-sm
              text-red-400
            `
            : `
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-violet-500/10
              px-3
              py-1.5
              text-sm
              text-violet-400
            `
      }
    >
      {running && (
        <Loader2
          className="
            size-3.5
            animate-spin
          "
        />
      )}

      {status}
    </div>
  );
}

// ============================================================
// STEP COMPONENT
// ============================================================

function Step({
  number,

  icon: Icon,

  title,

  description,
}: {
  number: string;

  icon: React.ElementType;

  title: string;

  description: string;
}) {
  return (
    <div
      className="
        flex
        gap-4
      "
    >
      <div
        className="
          flex
          size-10
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-white/[0.04]
        "
      >
        <Icon
          className="
            size-4
            text-violet-400
          "
        />
      </div>

      <div>
        <p
          className="
            text-xs
            text-zinc-700
          "
        >
          STEP {number}
        </p>

        <p
          className="
            mt-1
            text-sm
            font-medium
            text-white
          "
        >
          {title}
        </p>

        <p
          className="
            mt-1
            text-sm
            leading-6
            text-zinc-600
          "
        >
          {description}
        </p>
      </div>
    </div>
  );
}
