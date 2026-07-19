"use client";

import {
  CheckCircle2,
  Loader2,
} from "lucide-react";

interface ImportProgressProps {
  progress: number;

  stage:
    | "uploading"
    | "reading"
    | "validating"
    | "importing"
    | "completed";

  totalRows?: number;

  processedRows?: number;
}

const stageMessages = {
  uploading: {
    title: "Uploading CSV",
    description: "Uploading your CSV file to the server...",
  },

  reading: {
    title: "Reading CSV",
    description: "Parsing CSV rows...",
  },

  validating: {
    title: "Validating Leads",
    description: "Checking required fields and duplicates...",
  },

  importing: {
    title: "Importing Leads",
    description: "Saving leads into your workspace...",
  },

  completed: {
    title: "Import Completed",
    description: "All leads have been imported successfully.",
  },
};

export function ImportProgress({
  progress,
  stage,
  totalRows,
  processedRows,
}: ImportProgressProps) {
  const current =
    stageMessages[stage];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

      <div className="flex items-start gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">

          {stage === "completed" ? (
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
          ) : (
            <Loader2 className="h-6 w-6 animate-spin text-violet-400" />
          )}

        </div>

        <div className="flex-1">

          <div className="flex items-center justify-between">

            <h3 className="text-lg font-semibold text-white">
              {current.title}
            </h3>

            <span className="text-sm font-medium text-violet-300">
              {Math.round(progress)}%
            </span>

          </div>

          <p className="mt-2 text-sm text-zinc-500">
            {current.description}
          </p>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">

            <div
              className="h-full rounded-full bg-violet-500 transition-all duration-300"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

          {typeof totalRows ===
            "number" && (
            <div className="mt-5 flex items-center justify-between text-sm">

              <span className="text-zinc-500">
                {processedRows ?? 0} of{" "}
                {totalRows.toLocaleString()} rows
              </span>

              <span className="font-medium text-white">
                {totalRows > 0
                  ? Math.round(
                      ((processedRows ??
                        0) /
                        totalRows) *
                        100,
                    )
                  : 0}
                %
              </span>

            </div>
          )}

          {stage !==
            "completed" && (
            <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-sm text-amber-300">

              Please don't close this
              window while the import is
              running.

            </div>
          )}

        </div>

      </div>

    </div>
  );
}