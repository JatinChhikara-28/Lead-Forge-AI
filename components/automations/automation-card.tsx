"use client";

import {
  Clock3,
  History,
  Play,
  Power,
  Settings2,
  Trash2,
  Workflow,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import type { Automation } from "@/types/automation";

interface AutomationCardProps {
  automation: Automation;

  onConfigure: (automation: Automation) => void;

  onDelete: (automation: Automation) => void;

  onRun: (automation: Automation) => void;

  onHistory: (automation: Automation) => void;

  onToggle: (automation: Automation) => void;
}

const STATUS_STYLES = {
  Running:
    "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",

  Paused:
    "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20",

  Disabled:
    "bg-zinc-500/15 text-zinc-400 border border-zinc-500/20",

  Failed:
    "bg-red-500/15 text-red-400 border border-red-500/20",

  Waiting:
    "bg-sky-500/15 text-sky-400 border border-sky-500/20",
};

const PROVIDER_STYLES = {
  Internal:
    "bg-violet-500/15 text-violet-400",

  Webhook:
    "bg-orange-500/15 text-orange-400",

  n8n:
    "bg-green-500/15 text-green-400",

  Zapier:
    "bg-amber-500/15 text-amber-400",

  Make:
    "bg-cyan-500/15 text-cyan-400",

  Pipedream:
    "bg-pink-500/15 text-pink-400",
};

export function AutomationCard({
  automation,
  onConfigure,
  onDelete,
  onRun,
  onHistory,
  onToggle,
}: AutomationCardProps) {
  return (
    <Card className="group border-white/10 p-6 transition-all duration-200 hover:border-violet-500/30 hover:bg-white/[0.02]">
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">
            <Workflow className="h-6 w-6 text-violet-400" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              {automation.name}
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              {automation.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  STATUS_STYLES[
                    automation.status
                  ]
                }`}
              >
                {automation.status}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  PROVIDER_STYLES[
                    automation.provider
                  ]
                }`}
              >
                {automation.provider}
              </span>
            </div>
          </div>
        </div>

        <Button
          variant={
            automation.enabled
              ? "secondary"
              : "default"
          }
          onClick={() => onToggle(automation)}
        >
          <Power className="size-4" />

          {automation.enabled
            ? "Disable"
            : "Enable"}
        </Button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-white/[0.03] p-4">
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Trigger
          </p>

          <p className="mt-2 font-medium text-white">
            {automation.trigger}
          </p>
        </div>

        <div className="rounded-xl bg-white/[0.03] p-4">
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Action
          </p>

          <p className="mt-2 font-medium text-white">
            {automation.action}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-xl bg-white/[0.03] p-4">
          <p className="text-2xl font-bold text-emerald-400">
            {automation.success_count}
          </p>

          <p className="mt-1 text-xs uppercase tracking-wide text-zinc-500">
            Success
          </p>
        </div>

        <div className="rounded-xl bg-white/[0.03] p-4">
          <p className="text-2xl font-bold text-red-400">
            {automation.failure_count}
          </p>

          <p className="mt-1 text-xs uppercase tracking-wide text-zinc-500">
            Failed
          </p>
        </div>

        <div className="rounded-xl bg-white/[0.03] p-4">
          <Clock3 className="mb-2 h-5 w-5 text-violet-400" />

          <p className="truncate text-sm text-white">
            {automation.last_run
              ? new Date(
                  automation.last_run,
                ).toLocaleString()
              : "Never"}
          </p>

          <p className="mt-1 text-xs uppercase tracking-wide text-zinc-500">
            Last Run
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Button
          variant="secondary"
          onClick={() => onRun(automation)}
        >
          <Play className="size-4" />

          Run
        </Button>

        <Button
          variant="secondary"
          onClick={() =>
            onHistory(automation)
          }
        >
          <History className="size-4" />

          History
        </Button>

        <Button
          onClick={() =>
            onConfigure(automation)
          }
        >
          <Settings2 className="size-4" />

          Configure
        </Button>

        <Button
          variant="danger"
          onClick={() =>
            onDelete(automation)
          }
        >
          <Trash2 className="size-4" />

          Delete
        </Button>
      </div>
    </Card>
  );
}