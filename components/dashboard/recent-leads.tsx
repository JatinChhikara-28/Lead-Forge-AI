"use client";

import type { Lead } from "@/lib/analytics";

interface Props {
  leads?: Lead[] | null;
}

export default function RecentLeads({ leads }: Props) {
  const safeLeads = Array.isArray(leads)
    ? leads.filter(
        (lead): lead is Lead =>
          Boolean(lead) && typeof lead === "object"
      )
    : [];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d1117] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Recent Leads
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Latest discovered and enriched leads
          </p>
        </div>
      </div>

      {safeLeads.length === 0 ? (
        <div className="flex h-40 items-center justify-center text-sm text-zinc-500">
          No recent leads available
        </div>
      ) : (
        <div className="space-y-3">
          {safeLeads.map((lead) => (
            <div
              key={lead.id}
              className="rounded-xl border border-white/5 bg-white/[0.03] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-white">
                    {lead.business_name ?? "Unnamed lead"}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">
                    {lead.industry ?? "Unknown industry"}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm font-medium text-emerald-400">
                    {lead.qualification_status ?? "Unreviewed"}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {lead.score ?? 0} score
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}