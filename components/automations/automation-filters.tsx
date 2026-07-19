"use client";

import { RefreshCw, RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface AutomationFiltersProps {
  search: string;

  status: string;

  trigger: string;

  provider: string;

  statuses: string[];

  triggers: string[];

  providers: string[];

  loading?: boolean;

  onSearchChange: (value: string) => void;

  onStatusChange: (value: string) => void;

  onTriggerChange: (value: string) => void;

  onProviderChange: (value: string) => void;

  onRefresh: () => void;

  onReset: () => void;
}

export function AutomationFilters({
  search,
  status,
  trigger,
  provider,
  statuses,
  triggers,
  providers,
  loading = false,
  onSearchChange,
  onStatusChange,
  onTriggerChange,
  onProviderChange,
  onRefresh,
  onReset,
}: AutomationFiltersProps) {
  return (
    <Card className="border-white/10 p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />

          <input
            type="text"
            value={search}
            placeholder="Search automations..."
            onChange={(e) =>
              onSearchChange(e.target.value)
            }
            className="h-11 w-full rounded-lg border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          />
        </div>

        <select
          value={status}
          onChange={(e) =>
            onStatusChange(e.target.value)
          }
          className="h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white outline-none transition focus:border-violet-500"
        >
          {statuses.map((item) => (
            <option
              key={item}
              value={item}
              className="bg-zinc-900"
            >
              {item}
            </option>
          ))}
        </select>

        <select
          value={trigger}
          onChange={(e) =>
            onTriggerChange(e.target.value)
          }
          className="h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white outline-none transition focus:border-violet-500"
        >
          {triggers.map((item) => (
            <option
              key={item}
              value={item}
              className="bg-zinc-900"
            >
              {item}
            </option>
          ))}
        </select>

        <select
          value={provider}
          onChange={(e) =>
            onProviderChange(e.target.value)
          }
          className="h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white outline-none transition focus:border-violet-500"
        >
          {providers.map((item) => (
            <option
              key={item}
              value={item}
              className="bg-zinc-900"
            >
              {item}
            </option>
          ))}
        </select>

        <Button
          variant="secondary"
          disabled={loading}
          onClick={onRefresh}
        >
          <RefreshCw
            className={`size-4 ${
              loading ? "animate-spin" : ""
            }`}
          />

          Refresh
        </Button>

        <Button
          variant="secondary"
          onClick={onReset}
        >
          <RotateCcw className="size-4" />

          Reset
        </Button>
      </div>
    </Card>
  );
}