"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Check,
  ExternalLink,
  Globe2,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import {
  createScrapingJob,
  discoverLeads,
  saveDiscoveredLeads,
} from "@/lib/api";

import type {
  DiscoveryResult,
  DiscoverySource,
} from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";


// ============================================================
// DISCOVERY SOURCES
// ============================================================

const sources: Array<{
  id: DiscoverySource;
  label: string;
}> = [
  {
    id: "web",
    label: "Web",
  },
  {
    id: "instagram",
    label: "Instagram",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
  },
  {
    id: "youtube",
    label: "YouTube",
  },
];


// ============================================================
// DISCOVERY PAGE
// ============================================================

export default function DiscoveryPage() {
  const router = useRouter();

  const [source, setSource] =
    useState<DiscoverySource>("web");

  const [keywords, setKeywords] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [limit, setLimit] =
    useState(20);

  const [results, setResults] =
    useState<DiscoveryResult[]>([]);

  const [selectedUrls, setSelectedUrls] =
    useState<string[]>([]);

  const [executedQuery, setExecutedQuery] =
    useState("");

  const [searching, setSearching] =
    useState(false);

  const [enriching, setEnriching] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);


  // ============================================================
  // RESULT COUNTS
  // ============================================================

  const directlyScrapable = useMemo(() => {
    return results.filter(
      (result) =>
        result.can_scrape_directly
    );
  }, [results]);


  const instagramResults = useMemo(() => {
    return results.filter(
      (result) =>
        result.source === "instagram"
    );
  }, [results]);


  const selectableResults = useMemo(() => {
    return results.filter(
      (result) =>
        result.can_scrape_directly ||
        result.source === "instagram"
    );
  }, [results]);


  // ============================================================
  // CHECK IF RESULT CAN BE PROCESSED
  // ============================================================

  function canProcessResult(
    result: DiscoveryResult
  ) {
    return (
      result.can_scrape_directly ||
      result.source === "instagram"
    );
  }


  // ============================================================
  // SEARCH
  // ============================================================

  async function handleSearch() {
    if (!keywords.trim()) {
      setError(
        "Enter a niche or keyword."
      );

      return;
    }


    try {
      setSearching(true);

      setError(null);

      setResults([]);

      setSelectedUrls([]);

      setExecutedQuery("");


      const response =
        await discoverLeads({
          source,

          keywords:
            keywords.trim(),

          location:
            location.trim(),

          limit,
        });


      setResults(
        response.results
      );


      setExecutedQuery(
        response.query
      );


      // ========================================================
      // AUTO SELECT PROCESSABLE RESULTS
      // ========================================================
      //
      // Web results:
      //   Can be sent to the website scraper.
      //
      // Instagram results:
      //   Can be saved directly to the leads table.
      //

      setSelectedUrls(
        response.results
          .filter(
            (result) =>
              result.can_scrape_directly ||
              result.source === "instagram"
          )
          .map(
            (result) =>
              result.url
          )
      );

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Lead discovery failed."
      );

    } finally {
      setSearching(false);
    }
  }


  // ============================================================
  // TOGGLE RESULT
  // ============================================================

  function toggleResult(
    result: DiscoveryResult
  ) {
    if (
      !canProcessResult(result)
    ) {
      return;
    }


    setSelectedUrls(
      (current) => {
        if (
          current.includes(
            result.url
          )
        ) {
          return current.filter(
            (url) =>
              url !== result.url
          );
        }


        return [
          ...current,
          result.url,
        ];
      }
    );
  }


  // ============================================================
  // PROCESS SELECTED RESULTS
  // ============================================================

  async function handleEnrichSelected() {
    if (
      selectedUrls.length === 0
    ) {
      setError(
        "Select at least one lead."
      );

      return;
    }


    try {
      setEnriching(true);

      setError(null);


      // ========================================================
      // GET COMPLETE SELECTED RESULT OBJECTS
      // ========================================================

      const selectedResults =
        results.filter(
          (result) =>
            selectedUrls.includes(
              result.url
            )
        );


      // ========================================================
      // WEBSITE RESULTS
      // ========================================================
      //
      // These URLs go through:
      //
      // Playwright
      //     ↓
      // Data extraction
      //     ↓
      // Gemini enrichment
      //     ↓
      // Supabase
      //

      const websiteResults =
        selectedResults.filter(
          (result) =>
            result.can_scrape_directly
        );


      // ========================================================
      // INSTAGRAM RESULTS
      // ========================================================
      //
      // These cannot currently be processed
      // by the generic website scraper.
      //
      // Instead, they are saved directly with:
      //
      // username
      // Instagram URL
      // description
      //

      const selectedInstagramResults =
        selectedResults.filter(
          (result) =>
            result.source ===
            "instagram"
        );


      // ========================================================
      // SAVE INSTAGRAM LEADS
      // ========================================================

      let savedInstagramCount = 0;

      let skippedInstagramCount = 0;

      let failedInstagramCount = 0;


      if (
        selectedInstagramResults.length >
        0
      ) {
        const saveResult =
          await saveDiscoveredLeads(
            selectedInstagramResults
          );


        savedInstagramCount =
          saveResult.saved;


        skippedInstagramCount =
          saveResult.skipped;


        failedInstagramCount =
          saveResult.failed;


        console.log(
          "[DISCOVERY] Instagram save result:",
          saveResult
        );
      }


      // ========================================================
      // CREATE WEBSITE SCRAPING JOB
      // ========================================================

      if (
        websiteResults.length >
        0
      ) {
        await createScrapingJob({
          urls:
            websiteResults.map(
              (result) =>
                result.url
            ),

          fields: [
            "Business Name",
            "Contact Name",
            "Email",
            "Phone",
            "Location",
            "Industry",
            "LinkedIn",
            "Instagram",
          ],
        });
      }


      // ========================================================
      // LOG RESULT SUMMARY
      // ========================================================

      console.log(
        "[DISCOVERY] Processing completed:",
        {
          websitesQueued:
            websiteResults.length,

          instagramSaved:
            savedInstagramCount,

          instagramSkipped:
            skippedInstagramCount,

          instagramFailed:
            failedInstagramCount,
        }
      );


      // ========================================================
      // HANDLE FAILURES
      // ========================================================

      if (
        failedInstagramCount > 0 &&
        websiteResults.length === 0 &&
        savedInstagramCount === 0
      ) {
        setError(
          "The selected Instagram leads could not be saved."
        );

        return;
      }


      // ========================================================
      // REDIRECT
      // ========================================================
      //
      // If website scraping jobs were created,
      // show the jobs page.
      //
      // If only Instagram leads were saved,
      // show the leads page.
      //

      if (
        websiteResults.length >
        0
      ) {
        router.push(
          "/jobs"
        );

        return;
      }


      router.push(
        "/leads"
      );

    } catch (error) {
      console.error(
        "[DISCOVERY] Processing failed:",
        error
      );


      setError(
        error instanceof Error
          ? error.message
          : "Could not process the selected leads."
      );

    } finally {
      setEnriching(false);
    }
  }


  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div className="space-y-8">
      <PageHeader
        title="Lead Discovery"
        description="
          Discover candidate businesses
          and send selected leads
          into your processing pipeline.
        "
      />


      {/* ERROR */}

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


      {/* ====================================================== */}
      {/* SEARCH FORM */}
      {/* ====================================================== */}

      <Card className="p-6">
        <div
          className="
            grid
            gap-5
            lg:grid-cols-4
          "
        >

          {/* SOURCE */}

          <div>
            <label
              className="
                text-sm
                text-zinc-400
              "
            >
              Source
            </label>


            <select
              value={source}
              onChange={(event) =>
                setSource(
                  event.target
                    .value as DiscoverySource
                )
              }
              className="
                mt-2
                h-11
                w-full
                rounded-xl
                border
                border-white/10
                bg-zinc-950
                px-3
                text-sm
                text-white
                outline-none
                focus:border-violet-500/50
              "
            >
              {sources.map(
                (item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.label}
                  </option>
                )
              )}
            </select>
          </div>


          {/* KEYWORDS */}

          <div>
            <label
              className="
                text-sm
                text-zinc-400
              "
            >
              Niche / Keywords
            </label>


            <input
              value={keywords}
              onChange={(event) =>
                setKeywords(
                  event.target.value
                )
              }
              placeholder="SaaS companies"
              className="
                mt-2
                h-11
                w-full
                rounded-xl
                border
                border-white/10
                bg-zinc-950
                px-3
                text-sm
                text-white
                outline-none
                placeholder:text-zinc-700
                focus:border-violet-500/50
              "
            />
          </div>


          {/* LOCATION */}

          <div>
            <label
              className="
                text-sm
                text-zinc-400
              "
            >
              Location
            </label>


            <input
              value={location}
              onChange={(event) =>
                setLocation(
                  event.target.value
                )
              }
              placeholder="Delhi, India"
              className="
                mt-2
                h-11
                w-full
                rounded-xl
                border
                border-white/10
                bg-zinc-950
                px-3
                text-sm
                text-white
                outline-none
                placeholder:text-zinc-700
                focus:border-violet-500/50
              "
            />
          </div>


          {/* LIMIT */}

          <div>
            <label
              className="
                text-sm
                text-zinc-400
              "
            >
              Results
            </label>


            <input
              type="number"
              min={1}
              max={100}
              value={limit}
              onChange={(event) =>
                setLimit(
                  Math.min(
                    100,
                    Math.max(
                      1,
                      Number(
                        event.target.value
                      ) || 1
                    )
                  )
                )
              }
              className="
                mt-2
                h-11
                w-full
                rounded-xl
                border
                border-white/10
                bg-zinc-950
                px-3
                text-sm
                text-white
                outline-none
                focus:border-violet-500/50
              "
            />
          </div>
        </div>


        <Button
          size="lg"
          className="mt-6"
          disabled={
            searching ||
            !keywords.trim()
          }
          onClick={
            handleSearch
          }
        >
          {searching ? (
            <>
              <Loader2
                className="
                  size-4
                  animate-spin
                "
              />

              Discovering...
            </>
          ) : (
            <>
              <Search
                className="
                  size-4
                "
              />

              Discover Leads
            </>
          )}
        </Button>
      </Card>


      {/* ====================================================== */}
      {/* EXECUTED QUERY */}
      {/* ====================================================== */}

      {executedQuery && (
        <Card className="p-4">
          <p
            className="
              text-xs
              uppercase
              tracking-wide
              text-zinc-600
            "
          >
            Executed search query
          </p>


          <code
            className="
              mt-2
              block
              break-all
              text-sm
              text-violet-300
            "
          >
            {executedQuery}
          </code>
        </Card>
      )}


      {/* ====================================================== */}
      {/* RESULTS HEADER */}
      {/* ====================================================== */}

      {results.length > 0 && (
        <div
          className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <h2
              className="
                text-xl
                font-semibold
                text-white
              "
            >
              {results.length}
              {" "}
              results discovered
            </h2>


            <p
              className="
                mt-1
                text-sm
                text-zinc-500
              "
            >
              {directlyScrapable.length}
              {" "}
              website results ready to scrape
              {instagramResults.length > 0 && (
                <>
                  {" "}
                  and
                  {" "}
                  {instagramResults.length}
                  {" "}
                  Instagram profiles ready to save.
                </>
              )}
            </p>
          </div>


          <Button
            disabled={
              selectedUrls.length === 0 ||
              enriching
            }
            onClick={
              handleEnrichSelected
            }
          >
            {enriching ? (
              <Loader2
                className="
                  size-4
                  animate-spin
                "
              />
            ) : (
              <Sparkles
                className="
                  size-4
                "
              />
            )}


            {enriching
              ? "Processing..."
              : "Process Selected"}


            {selectedUrls.length > 0 &&
              ` (${selectedUrls.length})`}
          </Button>
        </div>
      )}


      {/* ====================================================== */}
      {/* RESULTS */}
      {/* ====================================================== */}

      <div className="space-y-3">
        {results.map(
          (result) => {
            const selected =
              selectedUrls.includes(
                result.url
              );


            const processable =
              canProcessResult(
                result
              );


            return (
              <Card
                key={result.url}
                className="p-5"
              >
                <div
                  className="
                    flex
                    items-start
                    gap-4
                  "
                >

                  {/* SELECT */}

                  <button
                    type="button"
                    disabled={
                      !processable
                    }
                    onClick={() =>
                      toggleResult(
                        result
                      )
                    }
                    aria-label={
                      selected
                        ? "Deselect lead"
                        : "Select lead"
                    }
                    className={
                      selected
                        ? `
                          mt-1
                          flex
                          size-5
                          shrink-0
                          items-center
                          justify-center
                          rounded-md
                          bg-violet-600
                        `
                        : `
                          mt-1
                          size-5
                          shrink-0
                          rounded-md
                          border
                          border-white/10
                          disabled:cursor-not-allowed
                          disabled:opacity-30
                        `
                    }
                  >
                    {selected && (
                      <Check
                        className="
                          size-3.5
                          text-white
                        "
                      />
                    )}
                  </button>


                  {/* CONTENT */}

                  <div
                    className="
                      min-w-0
                      flex-1
                    "
                  >
                    <div
                      className="
                        flex
                        flex-col
                        gap-3
                        sm:flex-row
                        sm:items-start
                        sm:justify-between
                      "
                    >
                      <div
                        className="
                          min-w-0
                        "
                      >
                        <div
                          className="
                            flex
                            items-center
                            gap-2
                          "
                        >
                          <SourceIcon
                            source={
                              result.source
                            }
                          />


                          <h3
                            className="
                              truncate
                              font-medium
                              text-white
                            "
                          >
                            {result.title}
                          </h3>
                        </div>


                        {result.domain && (
                          <p
                            className="
                              mt-1
                              text-xs
                              text-zinc-600
                            "
                          >
                            {result.domain}
                          </p>
                        )}
                      </div>


                      <a
                        href={
                          result.url
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="
                          flex
                          shrink-0
                          items-center
                          gap-2
                          text-sm
                          text-violet-400
                          hover:text-violet-300
                        "
                      >
                        Open

                        <ExternalLink
                          className="
                            size-4
                          "
                        />
                      </a>
                    </div>


                    {result.description && (
                      <p
                        className="
                          mt-3
                          line-clamp-3
                          text-sm
                          leading-6
                          text-zinc-500
                        "
                      >
                        {result.description}
                      </p>
                    )}


                    {/* STATUS BADGE */}

                    <div className="mt-4">
                      <ResultStatusBadge
                        result={
                          result
                        }
                      />
                    </div>
                  </div>
                </div>
              </Card>
            );
          }
        )}
      </div>


      {/* EMPTY PROCESSABLE RESULT INFORMATION */}

      {results.length > 0 &&
        selectableResults.length === 0 && (
          <Card className="p-5">
            <p
              className="
                text-sm
                text-amber-400
              "
            >
              These results cannot currently
              be processed automatically.
            </p>
          </Card>
        )}
    </div>
  );
}


// ============================================================
// RESULT STATUS BADGE
// ============================================================

function ResultStatusBadge({
  result,
}: {
  result: DiscoveryResult;
}) {
  if (
    result.source === "instagram"
  ) {
    return (
      <span
        className="
          rounded-full
          bg-pink-500/10
          px-2.5
          py-1
          text-xs
          text-pink-400
        "
      >
        Ready to save as Instagram lead
      </span>
    );
  }


  if (
    result.can_scrape_directly
  ) {
    return (
      <span
        className="
          rounded-full
          bg-emerald-500/10
          px-2.5
          py-1
          text-xs
          text-emerald-400
        "
      >
        Ready to scrape and enrich
      </span>
    );
  }


  return (
    <span
      className="
        rounded-full
        bg-amber-500/10
        px-2.5
        py-1
        text-xs
        text-amber-400
      "
    >
      Source-specific processing required
    </span>
  );
}


// ============================================================
// SOURCE ICON
// ============================================================

function SourceIcon({
  source,
}: {
  source: DiscoverySource;
}) {
  if (
    source === "instagram"
  ) {
    return (
      <FaInstagram
        className="
          size-4
          text-pink-400
        "
      />
    );
  }


  if (
    source === "linkedin"
  ) {
    return (
      <FaLinkedinIn
        className="
          size-4
          text-blue-400
        "
      />
    );
  }


  if (
    source === "youtube"
  ) {
    return (
      <FaYoutube
        className="
          size-4
          text-red-400
        "
      />
    );
  }


  return (
    <Globe2
      className="
        size-4
        text-violet-400
      "
    />
  );
}