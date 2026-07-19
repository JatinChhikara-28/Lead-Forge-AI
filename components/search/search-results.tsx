"use client";

import {
  Briefcase,
  Building2,
  Search,
  Send,
} from "lucide-react";

interface SearchResultsProps {
  loading: boolean;
  query: string;
  results: any;
}

export function SearchResults({
  loading,
  query,
  results,
}: SearchResultsProps) {

  if (loading) {
    return (
      <div className="p-8 text-center text-zinc-500">
        Searching...
      </div>
    );
  }

  if (!query) {
    return (
      <div className="p-8 text-center text-zinc-600">
        Start typing to search your workspace.
      </div>
    );
  }

  if (!results) {
    return null;
  }

  const total =
    results.leads.length +
    results.jobs.length +
    results.campaigns.length;

  if (total === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">

        <Search className="mb-4 h-10 w-10 text-zinc-700" />

        <p className="text-lg font-medium text-white">
          No results found
        </p>

        <p className="mt-2 text-sm text-zinc-500">
          Try another keyword.
        </p>

      </div>
    );
  }

  return (
    <div className="max-h-[550px] overflow-y-auto">

      {results.leads.length > 0 && (
        <SearchGroup
          title="Leads"
          icon={<Building2 size={16} />}
        >
          {results.leads.map((lead: any) => (
            <SearchItem
              key={lead.id}
              title={lead.business_name}
              subtitle={
                lead.email ??
                lead.industry
              }
            />
          ))}
        </SearchGroup>
      )}

      {results.jobs.length > 0 && (
        <SearchGroup
          title="Jobs"
          icon={<Briefcase size={16} />}
        >
          {results.jobs.map((job: any) => (
            <SearchItem
              key={job.id}
              title={job.name}
              subtitle={job.status}
            />
          ))}
        </SearchGroup>
      )}

      {results.campaigns.length > 0 && (
        <SearchGroup
          title="Campaigns"
          icon={<Send size={16} />}
        >
          {results.campaigns.map((campaign: any) => (
            <SearchItem
              key={campaign.id}
              title={campaign.name}
              subtitle={campaign.status}
            />
          ))}
        </SearchGroup>
      )}

    </div>
  );
}

function SearchGroup({
  title,
  icon,
  children,
}: any) {
  return (
    <div className="border-b border-white/5 p-3">

      <div className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">

        {icon}

        {title}

      </div>

      <div className="space-y-1">
        {children}
      </div>

    </div>
  );
}

function SearchItem({
  title,
  subtitle,
}: any) {
  return (
    <button
      className="
        flex
        w-full
        items-center
        rounded-lg
        px-3
        py-3
        text-left
        transition
        hover:bg-white/5
      "
    >

      <div>

        <p className="font-medium text-white">
          {title}
        </p>

        {subtitle && (
          <p className="text-sm text-zinc-500">
            {subtitle}
          </p>
        )}

      </div>

    </button>
  );
}