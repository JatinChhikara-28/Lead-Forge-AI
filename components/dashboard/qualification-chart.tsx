"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import type { QualificationPoint } from "@/lib/analytics";

interface Props {
  data?: QualificationPoint[] | null;
}

const COLORS: Record<string, string> = {
  Qualified: "#10B981",
  Review: "#F59E0B",
  Rejected: "#EF4444",
  Unknown: "#6B7280",
};

export default function QualificationChart({
  data,
}: Props) {
  const chartData = Array.isArray(data)
    ? data.filter(
        (item): item is QualificationPoint =>
          Boolean(item) &&
          typeof item === "object" &&
          typeof item.count !== "undefined"
      )
    : [];

  const total = chartData.reduce(
    (sum, item) => sum + Number(item?.count ?? 0),
    0
  );

  const qualified =
    chartData.find(
      (item) => item?.status === "Qualified"
    )?.count ?? 0;

  const qualificationRate =
    total > 0
      ? Math.round((qualified / total) * 100)
      : 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d1117] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Lead Qualification
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            AI qualification breakdown
          </p>
        </div>

        <div className="rounded-xl bg-emerald-500/10 px-3 py-2">
          <span className="text-sm font-semibold text-emerald-400">
            {qualificationRate}% Qualified
          </span>
        </div>
      </div>

      <div className="relative h-[340px]">
        {chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-zinc-500">
            No qualification data available
          </div>
        ) : (
          <>
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={120}
                  paddingAngle={4}
                  animationDuration={900}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`${entry.status}-${index}`}
                      fill={
                        COLORS[entry.status] ??
                        COLORS.Unknown
                      }
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => [
                    `${value} Leads`,
                    "Count",
                  ]}
                  contentStyle={{
                    background: "#18181b",
                    border:
                      "1px solid rgba(255,255,255,.08)",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-4xl font-bold text-white">
                {total}
              </p>

              <p className="mt-1 text-sm text-zinc-500">
                Total Leads
              </p>
            </div>
          </>
        )}
      </div>

      {chartData.length > 0 && (
        <div className="mt-6 space-y-3">
          {chartData.map((item, index) => {
            const percentage =
              total > 0
                ? Math.round(
                    (Number(item.count) / total) * 100
                  )
                : 0;

            return (
              <div
                key={`${item.status}-${index}`}
                className="rounded-xl border border-white/5 bg-white/[0.03] p-3"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor:
                          COLORS[item.status] ??
                          COLORS.Unknown,
                      }}
                    />

                    <span className="text-sm font-medium text-zinc-300">
                      {item.status}
                    </span>
                  </div>

                  <span className="font-semibold text-white">
                    {item.count}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor:
                        COLORS[item.status] ??
                        COLORS.Unknown,
                    }}
                  />
                </div>

                <div className="mt-2 text-right text-xs text-zinc-500">
                  {percentage}%
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}