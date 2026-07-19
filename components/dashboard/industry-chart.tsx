"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import type { IndustryPoint } from "@/lib/analytics";

interface Props {
  data?: IndustryPoint[] | null;
}

const COLORS = [
  "#8B5CF6",
  "#06B6D4",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#EC4899",
  "#3B82F6",
  "#84CC16",
];

export default function IndustryChart({ data }: Props) {
  const chartData = Array.isArray(data)
    ? data.filter(
        (item): item is IndustryPoint =>
          Boolean(item) &&
          typeof item === "object" &&
          typeof item.count !== "undefined"
      )
    : [];

  const total = chartData.reduce(
    (sum, item) => sum + Number(item?.count ?? 0),
    0
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d1117] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Industry Distribution
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Distribution of all discovered leads
          </p>
        </div>

        <div className="rounded-xl bg-violet-500/10 px-3 py-2">
          <span className="text-sm font-medium text-violet-400">
            {total} Leads
          </span>
        </div>
      </div>

      <div className="h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="industry"
              cx="50%"
              cy="50%"
              outerRadius={110}
              innerRadius={60}
              paddingAngle={3}
              animationDuration={900}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={entry.industry}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px",
                color: "#fff",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {chartData.map((item, index) => (
          <div
            key={item.industry}
            className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor:
                    COLORS[index % COLORS.length],
                }}
              />

              <span className="text-sm text-zinc-300">
                {item.industry}
              </span>
            </div>

            <span className="font-semibold text-white">
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}