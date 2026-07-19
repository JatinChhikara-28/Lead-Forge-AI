"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  MessageSquare,
  Phone,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { Campaign } from "@/lib/campaigns";

const CHANNEL_ICONS = {
  Email: Mail,
  WhatsApp: MessageSquare,
  Instagram: MessageSquare,
  LinkedIn: Mail,
  "AI Voice": Phone,
};

const STATUS_COLORS = {
  Draft: "bg-zinc-500/15 text-zinc-300",
  Running: "bg-emerald-500/15 text-emerald-400",
  Paused: "bg-yellow-500/15 text-yellow-400",
  Completed: "bg-blue-500/15 text-blue-400",
  Failed: "bg-red-500/15 text-red-400",
};

interface CampaignTableProps {
  campaigns: Campaign[];

  onView?: (campaign: Campaign) => void;

  onEdit?: (campaign: Campaign) => void;

  onDelete?: (campaign: Campaign) => void;
}

export function CampaignTable({
  campaigns,
  onView,
  onEdit,
  onDelete,
}: CampaignTableProps) {
  const [sortBy, setSortBy] =
    useState<
      | "name"
      | "status"
      | "channel"
      | "leads"
      | "replies"
    >("name");

  const [ascending, setAscending] =
    useState(true);

  const sortedCampaigns =
    useMemo(() => {
      const items = [...campaigns];

      items.sort((a, b) => {
        switch (sortBy) {
          case "name":
            return ascending
              ? a.name.localeCompare(b.name)
              : b.name.localeCompare(a.name);

          case "status":
            return ascending
              ? a.status.localeCompare(
                  b.status
                )
              : b.status.localeCompare(
                  a.status
                );

          case "channel":
            return ascending
              ? a.channel.localeCompare(
                  b.channel
                )
              : b.channel.localeCompare(
                  a.channel
                );

          case "leads":
            return ascending
              ? a.lead_count -
                  b.lead_count
              : b.lead_count -
                  a.lead_count;

          case "replies":
            return ascending
              ? a.reply_count -
                  b.reply_count
              : b.reply_count -
                  a.reply_count;

          default:
            return 0;
        }
      });

      return items;
    }, [
      campaigns,
      sortBy,
      ascending,
    ]);

  function toggleSort(
    field:
      | "name"
      | "status"
      | "channel"
      | "leads"
      | "replies"
  ) {
    if (sortBy === field) {
      setAscending(!ascending);
      return;
    }

    setSortBy(field);
    setAscending(true);
  }

  return (
    <Card className="overflow-hidden border-white/10">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="border-b border-white/10 bg-white/[0.02]">

            <tr>

              <Header
                title="Campaign"
                onClick={() =>
                  toggleSort("name")
                }
              />

              <Header
                title="Channel"
                onClick={() =>
                  toggleSort("channel")
                }
              />

              <Header
                title="Status"
                onClick={() =>
                  toggleSort("status")
                }
              />

              <Header
                title="Leads"
                align="right"
                onClick={() =>
                  toggleSort("leads")
                }
              />

              <Header
                title="Sent"
                align="right"
              />

              <Header
                title="Replies"
                align="right"
                onClick={() =>
                  toggleSort("replies")
                }
              />

              <Header
                title="Progress"
              />

              <Header
                title=""
              />

            </tr>

          </thead>

          <tbody>
                        {sortedCampaigns.map((campaign) => {
              const Icon =
                CHANNEL_ICONS[
                  campaign.channel as keyof typeof CHANNEL_ICONS
                ] ?? Mail;

              const progress =
                campaign.lead_count === 0
                  ? 0
                  : Math.min(
                      100,
                      Math.round(
                        (campaign.sent_count /
                          campaign.lead_count) *
                          100
                      )
                    );

              return (
                <tr
                  key={campaign.id}
                  className="border-b border-white/5 transition hover:bg-white/[0.03]"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10">
                        <Icon className="size-5 text-violet-400" />
                      </div>

                      <div>
                        <p className="font-medium text-white">
                          {campaign.name}
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                          {campaign.description ||
                            "No description"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5 text-zinc-300">
                    {campaign.channel}
                  </td>

                  <td className="px-6 py-5">
                    <StatusBadge
                      status={campaign.status}
                    />
                  </td>

                  <td className="px-6 py-5 text-right font-medium text-white">
                    {campaign.lead_count.toLocaleString()}
                  </td>

                  <td className="px-6 py-5 text-right font-medium text-white">
                    {campaign.sent_count.toLocaleString()}
                  </td>

                  <td className="px-6 py-5 text-right font-medium text-white">
                    {campaign.reply_count.toLocaleString()}
                  </td>

                  <td className="px-6 py-5 min-w-[180px]">
                    <div className="flex items-center gap-3">
                      <ProgressBar value={progress} />

                      <span className="w-10 text-xs text-zinc-400">
                        {progress}%
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2">

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          onView?.(campaign)
                        }
                      >
                        <Eye className="size-4" />
                      </Button>

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          onEdit?.(campaign)
                        }
                      >
                        <Pencil className="size-4" />
                      </Button>

                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() =>
                          onDelete?.(campaign)
                        }
                      >
                        <Trash2 className="size-4" />
                      </Button>

                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

interface HeaderProps {
  title: string;
  align?: "left" | "right";
  onClick?: () => void;
}

function Header({
  title,
  align = "left",
  onClick,
}: HeaderProps) {
  return (
    <th
      onClick={onClick}
      className={`cursor-pointer select-none px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-white ${
        align === "right"
          ? "text-right"
          : "text-left"
      }`}
    >
      {title}
    </th>
  );
}

function ProgressBar({
  value,
}: {
  value: number;
}) {
  return (
    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
      <div
        className="h-full rounded-full bg-violet-500 transition-all duration-500"
        style={{
          width: `${Math.min(
            100,
            Math.max(0, value)
          )}%`,
        }}
      />
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: string;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        STATUS_COLORS[
          status as keyof typeof STATUS_COLORS
        ] ??
        "bg-zinc-500/15 text-zinc-300"
      }`}
    >
      {status}
    </span>
  );
}