"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { GrowthPoint } from "@/lib/analytics";

interface Props {
  data: GrowthPoint[];
}

export default function LeadGrowthChart({ data }: Props) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-[#0d1117]
        p-6
      "
    >
      <h2 className="mb-6 text-lg font-semibold text-white">
        Lead Growth
      </h2>

      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="growth"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#8b5cf6"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="#8b5cf6"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#27272a"
            />

            <XAxis
              dataKey="date"
              stroke="#71717a"
            />

            <YAxis stroke="#71717a" />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="count"
              stroke="#8b5cf6"
              strokeWidth={3}
              fill="url(#growth)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}