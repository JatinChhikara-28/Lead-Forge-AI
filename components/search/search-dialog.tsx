"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Search } from "lucide-react";

import { useDebounce } from "@/hooks/use-debounce";
import { searchGlobal } from "@/lib/search";
import { SearchResults } from "./search-results";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState("");

  const [loading, setLoading] = useState(false);

  const [results, setResults] = useState({
    leads: [],
    jobs: [],
    campaigns: [],
  });

  const inputRef = useRef<HTMLInputElement>(null);

  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (!open) return;

    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  }, [open]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults({
        leads: [],
        jobs: [],
        campaigns: [],
      });

      return;
    }

    async function runSearch() {
      try {
        setLoading(true);

        const response = await searchGlobal(debouncedQuery);

        setResults(response);
      } finally {
        setLoading(false);
      }
    }

    runSearch();
  }, [debouncedQuery]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto mt-24 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#090b11] shadow-2xl"
      >
        <div className="flex items-center border-b border-white/10 px-5 py-4">
          <Search className="mr-3 size-5 text-zinc-500" />

          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leads, jobs, campaigns..."
            className="flex-1 bg-transparent text-lg outline-none placeholder:text-zinc-600"
          />

          {loading && (
            <Loader2 className="size-5 animate-spin text-violet-400" />
          )}
        </div>

        <SearchResults loading={loading} query={query} results={results} />
      </div>
    </div>
  );
}
