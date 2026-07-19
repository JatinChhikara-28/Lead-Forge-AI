"use client";

import { Search, RefreshCw, Filter, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface CampaignFiltersProps {
  search: string;
  status: string;
  channel: string;

  statuses: string[];
  channels: string[];

  loading?: boolean;

  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onChannelChange: (value: string) => void;

  onRefresh: () => void;
  onReset: () => void;
}

export function CampaignFilters({
  search,
  status,
  channel,
  statuses,
  channels,
  loading = false,

  onSearchChange,
  onStatusChange,
  onChannelChange,

  onRefresh,
  onReset,
}: CampaignFiltersProps) {
  return (
    <Card className="border-white/10 p-5">

      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

        {/* Search */}

        <div className="relative w-full xl:max-w-md">

          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />

          <input
            value={search}
            placeholder="Search campaigns..."
            onChange={(e) =>
              onSearchChange(e.target.value)
            }
            className="
              h-11
              w-full
              rounded-xl
              border
              border-white/10
              bg-zinc-950
              pl-11
              pr-4
              text-sm
              text-white
              outline-none
              transition
              focus:border-violet-500
            "
          />

        </div>

        {/* Filters */}

        <div className="flex flex-wrap items-center gap-3">

          <div className="relative">

            <Filter className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />

            <select
              value={status}
              onChange={(e) =>
                onStatusChange(e.target.value)
              }
              className="
                h-11
                rounded-xl
                border
                border-white/10
                bg-zinc-950
                pl-10
                pr-8
                text-sm
                text-white
                outline-none
                focus:border-violet-500
              "
            >
              {statuses.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>

          </div>

          <select
            value={channel}
            onChange={(e) =>
              onChannelChange(e.target.value)
            }
            className="
              h-11
              rounded-xl
              border
              border-white/10
              bg-zinc-950
              px-4
              text-sm
              text-white
              outline-none
              focus:border-violet-500
            "
          >
            {channels.map((item) => (
              <option
                key={item}
                value={item}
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
                loading
                  ? "animate-spin"
                  : ""
              }`}
            />

            Refresh

          </Button>

          <Button
            variant="ghost"
            onClick={onReset}
          >
            <RotateCcw className="size-4" />

            Reset

          </Button>

        </div>

      </div>

    </Card>
  );
}