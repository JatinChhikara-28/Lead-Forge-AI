"use client";

import {
  Activity,
  CheckCircle2,
  PlayCircle,
  XCircle,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import type { AutomationSummary } from "@/types/automation";

interface AutomationStatsProps {
  summary: AutomationSummary | null;
}

export function AutomationStats({
  summary,
}: AutomationStatsProps) {
  if (!summary) return null;

  const total = summary.total ?? 0;
  const active = summary.active ?? 0;
  const disabled = summary.disabled ?? 0;
  const successfulRuns = summary.successful_runs ?? 0;
  const failedRuns = summary.failed_runs ?? 0;
  const successRate = summary.success_rate ?? 0;

  const totalRuns =
    successfulRuns + failedRuns;

  const stats = [
    {
      title: "Automations",
      value: total.toLocaleString(),
      subtitle: "Total workflows",
      icon: Activity,
      iconClass: "text-violet-400",
      bgClass: "bg-violet-500/10",
    },
    {
      title: "Active",
      value: active.toLocaleString(),
      subtitle: `${disabled.toLocaleString()} disabled`,
      icon: PlayCircle,
      iconClass: "text-emerald-400",
      bgClass: "bg-emerald-500/10",
    },
    {
      title: "Failed Runs",
      value: failedRuns.toLocaleString(),
      subtitle: "Need attention",
      icon: XCircle,
      iconClass: "text-red-400",
      bgClass: "bg-red-500/10",
    },
    {
      title: "Success Rate",
      value: `${successRate.toFixed(1)}%`,
      subtitle: `${totalRuns.toLocaleString()} total runs`,
      icon: CheckCircle2,
      iconClass: "text-sky-400",
      bgClass: "bg-sky-500/10",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card
            key={stat.title}
            className="border-white/10 p-6 transition-all duration-200 hover:border-violet-500/20 hover:bg-white/[0.02]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-zinc-500">
                  {stat.title}
                </p>

                <h2 className="mt-3 text-4xl font-bold text-white">
                  {stat.value}
                </h2>

                <p className="mt-2 text-xs text-zinc-500">
                  {stat.subtitle}
                </p>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgClass}`}
              >
                <Icon
                  className={`h-6 w-6 ${stat.iconClass}`}
                />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}