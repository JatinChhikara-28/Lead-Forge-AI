"use client";



import CommandSearch from "@/components/search/command-search";
import { SearchDialog } from "@/components/search/search-dialog";
import { useCommandSearch } from "@/hooks/use-command-search";
import { NotificationBell } from "@/components/notifications/notification-bell";

export function Header() {
  const { open, openDialog, closeDialog } = useCommandSearch();

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-[#07090f]/80 px-6 backdrop-blur-xl">
        {/* Global Search */}

        <CommandSearch onOpen={openDialog} />

        {/* Right Side */}

        <div className="ml-auto flex items-center gap-3">
          {/* Notifications */}

          <div className="ml-auto flex items-center gap-3">
            <NotificationBell />
          </div>
        

          {/* User */}

          <button className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-white/[0.04]">
            <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-semibold text-white">
              JC
            </div>

            <div className="hidden text-left md:block">
              <p className="text-sm font-medium text-white">Jatin</p>

              <p className="text-xs text-zinc-600">Workspace</p>
            </div>
          </button>
        </div>
      </header>

      {/* Global Search Dialog */}

      <SearchDialog open={open} onClose={closeDialog} />
    </>
  );
}
