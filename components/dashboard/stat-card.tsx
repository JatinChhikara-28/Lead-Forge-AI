"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "from-violet-600 to-fuchsia-600",
}: StatCardProps) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-[#0d1117]
        p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-violet-500/40
        hover:shadow-2xl
        hover:shadow-violet-900/20
      "
    >
      <div
        className={`
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-10
          bg-gradient-to-br
          ${color}
        `}
      />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-400">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
            {value}
          </h2>

          {subtitle && (
            <div className="mt-4 flex items-center text-sm font-medium text-emerald-400">
              <ArrowUpRight className="mr-1 h-4 w-4" />
              {subtitle}
            </div>
          )}
        </div>

        <div
          className={`
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            ${color}
            text-white
            shadow-xl
          `}
        >
          <Icon size={26} />
        </div>
      </div>
    </div>
  );
}