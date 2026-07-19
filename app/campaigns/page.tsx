"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { Mail, Plus } from "lucide-react";

import { CampaignDialog } from "@/components/campaigns/campaign-dialog";
import { CampaignFilters } from "@/components/campaigns/campaign-filters";
import { CampaignTable } from "@/components/campaigns/campaign-table";
import { DeleteDialog } from "@/components/campaigns/delete-dialog";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

import {
  Campaign,
  CampaignSummary,
  getCampaigns,
  getCampaignSummary,
} from "@/lib/campaigns";

export default function CampaignPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [summary, setSummary] = useState<CampaignSummary | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [channelFilter, setChannelFilter] = useState("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedCampaign, setSelectedCampaign] =
    useState<Campaign | null>(null);

  const loadCampaigns = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [campaignsData, summaryData] = await Promise.all([
        getCampaigns(),
        getCampaignSummary(),
      ]);

      setCampaigns(campaignsData);
      setSummary(summaryData);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to load campaigns."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCampaigns();
  }, [loadCampaigns]);

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const matchesSearch = campaign.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        campaign.status === statusFilter;

      const matchesChannel =
        channelFilter === "All" ||
        campaign.channel === channelFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesChannel
      );
    });
  }, [
    campaigns,
    search,
    statusFilter,
    channelFilter,
  ]);

  const statuses = useMemo(() => {
    return [
      "All",
      ...new Set(campaigns.map((c) => c.status)),
    ];
  }, [campaigns]);

  const channels = useMemo(() => {
    return [
      "All",
      ...new Set(campaigns.map((c) => c.channel)),
    ];
  }, [campaigns]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Campaigns"
        description="Create, manage and monitor all outreach campaigns."
        action={
          <Button
            onClick={() => {
              setSelectedCampaign(null);
              setDialogOpen(true);
            }}
          >
            <Plus className="mr-2 size-4" />
            New Campaign
          </Button>
        }
      />

      {summary && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Campaigns"
            value={summary.total_campaigns}
            subtitle="Total campaigns"
          />

          <SummaryCard
            title="Running"
            value={summary.running}
            subtitle="Currently Active"
            color="text-emerald-400"
          />

          <SummaryCard
            title="Leads"
            value={summary.total_leads}
            subtitle="Across campaigns"
            color="text-violet-400"
          />

          <SummaryCard
            title="Replies"
            value={summary.replies}
            subtitle="Positive replies"
            color="text-sky-400"
          />
        </div>
      )}

      <CampaignFilters
        search={search}
        status={statusFilter}
        channel={channelFilter}
        statuses={statuses}
        channels={channels}
        loading={loading}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onChannelChange={setChannelFilter}
        onRefresh={loadCampaigns}
        onReset={() => {
          setSearch("");
          setStatusFilter("All");
          setChannelFilter("All");
        }}
      />
            {loading && (
        <div className="grid gap-5 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card
              key={index}
              className="animate-pulse border-white/10 p-6"
            >
              <div className="h-10 w-10 rounded-xl bg-white/10" />

              <div className="mt-5 h-5 w-40 rounded bg-white/10" />

              <div className="mt-3 h-4 w-24 rounded bg-white/10" />

              <div className="mt-8 h-2 rounded bg-white/10" />

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="h-12 rounded bg-white/10" />
                <div className="h-12 rounded bg-white/10" />
                <div className="h-12 rounded bg-white/10" />
              </div>
            </Card>
          ))}
        </div>
      )}

      {!loading && error && (
        <Card className="border-white/10 p-10 text-center">
          <p className="text-red-400">{error}</p>

          <Button
            className="mt-6"
            onClick={loadCampaigns}
          >
            Retry
          </Button>
        </Card>
      )}

      {!loading &&
        !error &&
        filteredCampaigns.length === 0 && (
          <Card className="flex flex-col items-center justify-center border-white/10 py-20">
            <div className="rounded-full bg-violet-500/10 p-5">
              <Mail className="h-10 w-10 text-violet-400" />
            </div>

            <h2 className="mt-6 text-xl font-semibold text-white">
              No campaigns found
            </h2>

            <p className="mt-2 max-w-md text-center text-sm text-zinc-500">
              Try changing your filters or create your
              first outreach campaign.
            </p>

            <Button
              className="mt-8"
              onClick={() => {
                setSelectedCampaign(null);
                setDialogOpen(true);
              }}
            >
              <Plus className="mr-2 size-4" />
              Create Campaign
            </Button>
          </Card>
        )}

      {!loading &&
        !error &&
        filteredCampaigns.length > 0 && (
          <CampaignTable
            campaigns={filteredCampaigns}
            onView={(campaign) => {
              console.log("View campaign", campaign);
            }}
            onEdit={(campaign) => {
              setSelectedCampaign(campaign);
              setDialogOpen(true);
            }}
            onDelete={(campaign) => {
              setSelectedCampaign(campaign);
              setDeleteOpen(true);
            }}
          />
        )}

      <CampaignDialog
        open={dialogOpen}
        campaign={selectedCampaign}
        onClose={() => {
          setDialogOpen(false);
          setSelectedCampaign(null);
        }}
        onSuccess={async () => {
          await loadCampaigns();
          setDialogOpen(false);
          setSelectedCampaign(null);
        }}
      />

      <DeleteDialog
        open={deleteOpen}
        campaign={selectedCampaign}
        onClose={() => {
          setDeleteOpen(false);
          setSelectedCampaign(null);
        }}
        onDeleted={async () => {
          await loadCampaigns();
          setDeleteOpen(false);
          setSelectedCampaign(null);
        }}
      />
    </div>
  );
}
type SummaryCardProps = {
  title: string;
  value: number;
  subtitle: string;
  color?: string;
};

function SummaryCard({
  title,
  value,
  subtitle,
  color = "text-white",
}: SummaryCardProps) {
  return (
    <Card className="border-white/10 p-6 transition-all duration-200 hover:border-violet-500/20 hover:bg-white/[0.02]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500">
            {title}
          </p>

          <h2
            className={`mt-3 text-4xl font-bold tracking-tight ${color}`}
          >
            {value.toLocaleString()}
          </h2>

          <p className="mt-2 text-xs text-zinc-500">
            {subtitle}
          </p>
        </div>
      </div>
    </Card>
  );
}