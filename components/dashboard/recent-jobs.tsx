"use client";

import {
  Globe,
  Clock,
  CheckCircle2,
  Loader2,
  XCircle,
  ChevronRight,
} from "lucide-react";

import type { Job } from "@/lib/analytics";

interface Props {
  jobs: Job[];
}

function getStatusColor(status: string) {
  switch (status) {
    case "Completed":
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";

    case "Running":
    case "Scraping":
    case "Discovering":
      return "bg-blue-500/15 text-blue-400 border-blue-500/20";

    case "Queued":
      return "bg-yellow-500/15 text-yellow-400 border-yellow-500/20";

    case "Failed":
      return "bg-red-500/15 text-red-400 border-red-500/20";

    default:
      return "bg-zinc-700/20 text-zinc-300 border-zinc-600";
  }
}

function getProgress(job: Job) {
  if (job.progress !== undefined) {
    return job.progress;
  }

  switch (job.status) {
    case "Completed":
      return 100;

    case "Scraping":
      return 65;

    case "Discovering":
      return 30;

    case "Running":
      return 55;

    case "Queued":
      return 5;

    default:
      return 0;
  }
}

function StatusIcon({ status }: { status: string }) {
  switch (status) {
    case "Completed":
      return (
        <CheckCircle2
          size={16}
          className="text-emerald-400"
        />
      );

    case "Failed":
      return (
        <XCircle
          size={16}
          className="text-red-400"
        />
      );

    default:
      return (
        <Loader2
          size={16}
          className="animate-spin text-blue-400"
        />
      );
  }
}

export default function RecentJobs({
  jobs,
}: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d1117]">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-white/10 p-6">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Recent Jobs
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Live scraping activity
          </p>
        </div>

        <span className="rounded-xl bg-blue-500/10 px-3 py-2 text-sm font-medium text-blue-400">
          {jobs.length} Jobs
        </span>
      </div>

      {jobs.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center">
          <Globe className="mb-4 h-10 w-10 text-zinc-600" />

          <p className="text-lg font-medium text-zinc-400">
            No Jobs Running
          </p>

          <p className="mt-2 text-sm text-zinc-600">
            Start a scraper to monitor activity.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-white/5">
          {jobs.map((job) => {
            const progress = getProgress(job);

            return (
              <div
                key={job.id}
                className="group cursor-pointer p-5 transition-all duration-300 hover:bg-white/[0.03]"
              >
                {/* Top */}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg">
                      <Globe
                        size={22}
                        className="text-white"
                      />
                    </div>

                    <div>
                      <h3 className="max-w-md truncate font-semibold text-white transition group-hover:text-blue-400">
                        {job.target_url}
                      </h3>

                      <div className="mt-1 flex items-center gap-2 text-sm text-zinc-500">
                        <Clock size={14} />

                        {new Date(
                          job.created_at
                        ).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium ${getStatusColor(
                        job.status
                      )}`}
                    >
                      <StatusIcon status={job.status} />

                      {job.status}
                    </div>

                    <ChevronRight className="text-zinc-600 transition group-hover:translate-x-1 group-hover:text-blue-400" />
                  </div>
                </div>

                {/* Progress */}

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-zinc-500">
                      Progress
                    </span>

                    <span className="font-medium text-white">
                      {progress}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-700"
                      style={{
                        width: `${progress}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}