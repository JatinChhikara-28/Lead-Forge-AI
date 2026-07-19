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

import { Card } from "@/components/ui/card";

const data = [
  { name: "Mon", leads: 420 },
  { name: "Tue", leads: 680 },
  { name: "Wed", leads: 540 },
  { name: "Thu", leads: 920 },
  { name: "Fri", leads: 760 },
  { name: "Sat", leads: 1100 },
  { name: "Sun", leads: 1280 },
];

export function DashboardChart() {
  return (
    <Card className="p-5">
      <div>
        <h2 className="font-medium text-white">
          Lead Growth
        </h2>

        <p className="mt-1 text-sm text-zinc-600">
          Leads discovered over the last 7 days
        </p>
      </div>

      <div className="mt-6 h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="leadGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#8b5cf6"
                  stopOpacity={0.35}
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
              stroke="#ffffff0d"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              stroke="#52525b"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#52525b"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "#11131c",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: "12px",
              }}
            />

            <Area
              type="monotone"
              dataKey="leads"
              stroke="#8b5cf6"
              strokeWidth={2}
              fill="url(#leadGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}