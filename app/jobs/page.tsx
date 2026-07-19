"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  Globe,
  Loader2,
} from "lucide-react";

import {
  getJobs,
} from "@/lib/api";

import type {
  ScrapingJob,
} from "@/types";

import {
  Badge,
} from "@/components/ui/badge";

import {
  Card,
} from "@/components/ui/card";

import {
  PageHeader,
} from "@/components/ui/page-header";

import {
  Progress,
} from "@/components/ui/progress";


export default function JobsPage() {

  const [
    jobs,
    setJobs
  ] = useState<ScrapingJob[]>([]);

  const [
    loading,
    setLoading
  ] = useState(true);


  async function loadJobs() {

    try {

      const data =
        await getJobs();

      setJobs(data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  }


  useEffect(() => {

    loadJobs();

    const interval =
      setInterval(
        loadJobs,
        2000
      );

    return () =>
      clearInterval(
        interval
      );

  }, []);


  return (
    <div className="space-y-8">

      <PageHeader
        title="Scraping Jobs"
        description="Monitor scraping progress and processing status."
      />


      {loading ? (

        <Card className="flex items-center justify-center p-16">

          <Loader2 className="size-6 animate-spin text-violet-400" />

        </Card>

      ) : jobs.length === 0 ? (

        <Card className="p-16 text-center">

          <p className="text-zinc-400">
            No scraping jobs yet.
          </p>

        </Card>

      ) : (

        <div className="space-y-4">

          {jobs.map(
            (job) => {

              const percentage =
                job.total_urls > 0
                  ? Math.round(
                      (
                        job.processed_urls
                        / job.total_urls
                      )
                      * 100
                    )
                  : 0;


              return (

                <Card
                  key={job.id}
                  className="p-6"
                >

                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    <div>

                      <div className="flex items-center gap-3">

                        <h2 className="font-medium text-white">
                          {job.name}
                        </h2>

                        <Badge
                          variant={
                            job.status
                              === "Completed"
                              ? "success"
                              : job.status
                                  === "Running"
                              ? "purple"
                              : job.status
                                  === "Failed"
                              ? "danger"
                              : "default"
                          }
                        >
                          {job.status}
                        </Badge>

                      </div>


                      {job.current_url && (

                        <div className="mt-3 flex items-center gap-2 text-sm text-zinc-500">

                          <Globe className="size-4" />

                          <span className="max-w-md truncate">
                            {job.current_url}
                          </span>

                        </div>

                      )}

                    </div>


                    <div className="grid grid-cols-3 gap-6 text-center">

                      <Metric
                        value={
                          job.successful_urls
                        }
                        label="Successful"
                      />

                      <Metric
                        value={
                          job.failed_urls
                        }
                        label="Failed"
                        danger
                      />

                      <Metric
                        value={`${percentage}%`}
                        label="Progress"
                        purple
                      />

                    </div>

                  </div>


                  <div className="mt-6">

                    <Progress
                      value={percentage}
                    />

                    <p className="mt-2 text-xs text-zinc-600">
                      {job.processed_urls}
                      {" / "}
                      {job.total_urls}
                      {" URLs processed"}
                    </p>

                  </div>

                </Card>

              );

            }
          )}

        </div>

      )}

    </div>
  );
}


function Metric({
  value,
  label,
  danger = false,
  purple = false,
}: {
  value: number | string;
  label: string;
  danger?: boolean;
  purple?: boolean;
}) {

  return (
    <div>

      <p
        className={
          danger
            ? "text-lg font-semibold text-red-400"
            : purple
            ? "text-lg font-semibold text-violet-400"
            : "text-lg font-semibold text-white"
        }
      >
        {value}
      </p>

      <p className="text-xs text-zinc-600">
        {label}
      </p>

    </div>
  );
}