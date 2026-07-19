"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Download,
  RefreshCw,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export interface ImportSummaryData {
  total: number;

  imported: number;

  updated: number;

  duplicates: number;

  failed: number;

  errorReportUrl?: string;
}

interface ImportSummaryProps {
  summary: ImportSummaryData;

  onDone: () => void;

  onImportAnother: () => void;
}

export function ImportSummary({
  summary,
  onDone,
  onImportAnother,
}: ImportSummaryProps) {
  const cards = [
    {
      title: "Imported",
      value: summary.imported,
      icon: CheckCircle2,
      iconClass: "text-emerald-400",
      bgClass: "bg-emerald-500/10",
    },
    {
      title: "Updated",
      value: summary.updated,
      icon: RefreshCw,
      iconClass: "text-violet-400",
      bgClass: "bg-violet-500/10",
    },
    {
      title: "Duplicates",
      value: summary.duplicates,
      icon: AlertTriangle,
      iconClass: "text-amber-400",
      bgClass: "bg-amber-500/10",
    },
    {
      title: "Failed",
      value: summary.failed,
      icon: XCircle,
      iconClass: "text-red-400",
      bgClass: "bg-red-500/10",
    },
  ];

  return (
    <div className="space-y-8">

      <div className="text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">

          <CheckCircle2 className="h-10 w-10 text-emerald-400" />

        </div>

        <h2 className="mt-6 text-3xl font-bold text-white">
          Import Completed
        </h2>

        <p className="mt-2 text-zinc-500">
          {summary.total.toLocaleString()} rows processed successfully.
        </p>

      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Card
              key={card.title}
              className="border-white/10 p-5"
            >
              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-zinc-500">
                    {card.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold text-white">
                    {card.value.toLocaleString()}
                  </h3>

                </div>

                <div
                  className={`rounded-xl p-3 ${card.bgClass}`}
                >
                  <Icon
                    className={`h-6 w-6 ${card.iconClass}`}
                  />
                </div>

              </div>
            </Card>
          );
        })}

      </div>

      {summary.failed > 0 &&
        summary.errorReportUrl && (
          <Card className="border-red-500/20 bg-red-500/5 p-5">

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

              <div>

                <h3 className="font-semibold text-red-300">
                  Some rows could not be imported
                </h3>

                <p className="mt-2 text-sm text-red-200/80">
                  Download the error report to
                  see which rows failed and why.
                </p>

              </div>

              <Button
                variant="secondary"
                onClick={() =>
                  window.open(
                    summary.errorReportUrl,
                    "_blank",
                  )
                }
              >
                <Download className="mr-2 h-4 w-4" />
                Download Report
              </Button>

            </div>

          </Card>
        )}

      <div className="flex justify-end gap-3">

        <Button
          variant="secondary"
          onClick={onImportAnother}
        >
          Import Another CSV
        </Button>

        <Button onClick={onDone}>
          Done
        </Button>

      </div>

    </div>
  );
}