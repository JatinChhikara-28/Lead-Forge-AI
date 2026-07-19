"use client";

import { Command, Search } from "lucide-react";

interface CommandSearchProps {
  onOpen: () => void;
}

export default function CommandSearch({ onOpen }: CommandSearchProps) {
  return (
    <button
      onClick={onOpen}
      className="hidden w-full max-w-xl items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-left transition hover:border-violet-500/30 hover:bg-white/[0.05] lg:flex"
    >
      <Search className="size-4 text-zinc-500" />

      <span className="flex-1 text-sm text-zinc-500">
        Search leads, jobs, campaigns...
      </span>

      <div className="flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-xs text-zinc-500">
        <Command className="size-3" />K
      </div>
    </button>
  );
}
