"use client";

import { X, Clock3, CheckCircle2, XCircle, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import type {
  Automation,
  AutomationRun,
} from "@/types/automation";

interface AutomationHistoryDialogProps {
  open: boolean;

  automation: Automation | null;

  loading: boolean;

  history: AutomationRun[];

  onClose: () => void;

  onRefresh: () => void;
}

const STATUS_COLORS = {
  Success:
    "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",

  Failed:
    "bg-red-500/15 text-red-400 border border-red-500/20",

  Running:
    "bg-sky-500/15 text-sky-400 border border-sky-500/20",
};

export function AutomationHistoryDialog({
  open,
  automation,
  loading,
  history,
  onClose,
  onRefresh,
}: AutomationHistoryDialogProps) {
  if (!open || !automation) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

      <Card className="flex max-h-[85vh] w-full max-w-5xl flex-col border-white/10">

        <div className="flex items-center justify-between border-b border-white/10 p-6">

          <div>

            <h2 className="text-2xl font-semibold text-white">
              Execution History
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              {automation.name}
            </p>

          </div>

          <div className="flex items-center gap-3">

            <Button
              variant="secondary"
              onClick={onRefresh}
            >
              Refresh
            </Button>

            <Button
              variant="secondary"
              onClick={onClose}
            >
              <X className="size-4" />
            </Button>

          </div>

        </div>

        <div className="overflow-auto">

          {loading ? (

            <div className="flex h-80 items-center justify-center">

              <Loader2 className="h-8 w-8 animate-spin text-violet-400" />

            </div>

          ) : history.length === 0 ? (

            <div className="flex h-80 flex-col items-center justify-center">

              <Clock3 className="mb-4 h-12 w-12 text-zinc-600" />

              <h3 className="text-lg font-medium text-white">
                No executions found
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                This automation has not been executed yet.
              </p>

            </div>

          ) : (

            <table className="w-full">

              <thead className="sticky top-0 bg-zinc-950">

                <tr className="border-b border-white/10">

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Status
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Executed At
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Duration
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Message
                  </th>

                </tr>

              </thead>

              <tbody>

                {history.map((run) => (

                  <tr
                    key={run.id}
                    className="border-b border-white/5 transition hover:bg-white/[0.02]"
                  >

                    <td className="px-6 py-5">

                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                          STATUS_COLORS[
                            run.status
                          ]
                        }`}
                      >

                        {run.status ===
                        "Success" ? (

                          <CheckCircle2 className="mr-1 h-3.5 w-3.5" />

                        ) : run.status ===
                          "Failed" ? (

                          <XCircle className="mr-1 h-3.5 w-3.5" />

                        ) : (

                          <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />

                        )}

                        {run.status}

                      </span>

                    </td>

                    <td className="px-6 py-5 text-sm text-white">

                      {new Date(
                        run.created_at,
                      ).toLocaleString()}

                    </td>

                    <td className="px-6 py-5 text-sm text-zinc-400">

                      {run.duration_ms.toLocaleString()} ms

                    </td>

                    <td className="max-w-md px-6 py-5 text-sm text-zinc-300">

                      {run.message}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </Card>

    </div>
  );
}