"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Database,
  MailCheck,
  Search,
  Workflow,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { PageHeader } from "@/components/ui/page-header";

import StatCard from "@/components/dashboard/stat-card";
import LeadGrowthChart from "@/components/dashboard/lead-growth-chart";
import IndustryChart from "@/components/dashboard/industry-chart";
import QualificationChart from "@/components/dashboard/qualification-chart";
import RecentLeads from "@/components/dashboard/recent-leads";
import RecentJobs from "@/components/dashboard/recent-jobs";

import {
  getOverview,
  getGrowth,
  getIndustry,
  getQualification,
  getRecentLeads,
  getRecentJobs,
  type DashboardOverview,
  type GrowthPoint,
  type IndustryPoint,
  type QualificationPoint,
  type Lead,
  type Job,
} from "@/lib/analytics";

function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="h-8 w-60 rounded-lg bg-zinc-800" />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-40 rounded-2xl bg-zinc-900"
          />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
        <div className="h-[420px] rounded-2xl bg-zinc-900" />
        <div className="h-[420px] rounded-2xl bg-zinc-900" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="h-[420px] rounded-2xl bg-zinc-900" />
        <div className="h-[420px] rounded-2xl bg-zinc-900" />
      </div>

      <div className="grid gap-6">
        <div className="h-[520px] rounded-2xl bg-zinc-900" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [overview, setOverview] = useState<DashboardOverview | null>(null);

  const [growth, setGrowth] = useState<GrowthPoint[]>([]);

  const [industry, setIndustry] = useState<IndustryPoint[]>([]);

  const [qualification, setQualification] = useState<
    QualificationPoint[]
  >([]);

  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);

  const [recentJobs, setRecentJobs] = useState<Job[]>([]);

  const loadDashboard = useCallback(
    async (silent = false) => {
      try {
        if (silent) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const [
          overviewData,
          growthData,
          industryData,
          qualificationData,
          leadsData,
          jobsData,
        ] = await Promise.all([
          getOverview(),
          getGrowth(),
          getIndustry(),
          getQualification(),
          getRecentLeads(),
          getRecentJobs(),
        ]);

        console.log("Overview", overviewData);

        setOverview(overviewData);

        setGrowth(
          Array.isArray(growthData)
            ? growthData
            : []
        );

        setIndustry(
          Array.isArray(industryData)
            ? industryData
            : []
        );

        setQualification(
          Array.isArray(qualificationData)
            ? qualificationData
            : []
        );

        setRecentLeads(
          Array.isArray(leadsData)
            ? leadsData
            : []
        );

        setRecentJobs(
          Array.isArray(jobsData)
            ? jobsData
            : []
        );
      } catch (e) {
        console.error(e);

        setError("Failed to load dashboard.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    const interval = setInterval(() => {
      loadDashboard(true);
    }, 30000);

    return () => clearInterval(interval);
  }, [loadDashboard]);

  const stats = useMemo(
    () => [
      {
        title: "Total Leads",
        value: (
          Number(
            overview?.total_leads ?? 0
          ) || 0
        ).toLocaleString(),
        subtitle: `${
          overview?.total_leads ?? 0
        } total`,
        icon: Database,
        color: "from-blue-600 to-cyan-500",
      },

      {
        title: "Qualified",
        value: (
          Number(
            overview?.qualified_leads ?? 0
          ) || 0
        ).toLocaleString(),
        subtitle: `${
          overview?.qualified_leads ?? 0
        } qualified`,
        icon: Search,
        color: "from-emerald-500 to-green-600",
      },

      {
        title: "Verified Emails",
        value: (
          Number(
            overview?.emails_found ?? 0
          ) || 0
        ).toLocaleString(),
        subtitle: `${
          overview?.emails_found ?? 0
        } emails`,
        icon: MailCheck,
        color: "from-violet-600 to-fuchsia-600",
      },

      {
        title: "Running Jobs",
        value: Number(
          overview?.running_jobs ?? 0
        ),
        subtitle: `${overview?.running_jobs ?? 0} active`,
        icon: Workflow,
        color: "from-orange-500 to-red-500",
      },
    ],
    [overview]
  );

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-6">
        <AlertCircle
          className="text-red-500"
          size={52}
        />

        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold text-white">
            Dashboard Error
          </h2>

          <p className="text-zinc-400">
            {error}
          </p>
        </div>

        <button
          onClick={() => loadDashboard()}
          className="rounded-xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-500"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Monitor scraping, AI enrichment and outreach performance."
      >
        <button
          onClick={() => loadDashboard(true)}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition hover:bg-zinc-800"
        >
          <RefreshCw
            size={16}
            className={
              refreshing
                ? "animate-spin"
                : ""
            }
          />

          Refresh
        </button>
      </PageHeader>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>
            <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
        <LeadGrowthChart data={Array.isArray(growth) ? growth : []} />

        <QualificationChart
          data={Array.isArray(qualification) ? qualification : []}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <IndustryChart
          data={Array.isArray(industry) ? industry : []}
        />

        <RecentJobs
          jobs={recentJobs}
        />
      </div>

      <RecentLeads
        leads={recentLeads}
      />
    </div>
  );
}