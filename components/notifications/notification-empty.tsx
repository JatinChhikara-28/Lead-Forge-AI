"use client";

import { BellOff } from "lucide-react";

export function NotificationEmpty() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16">
      <BellOff className="mb-4 h-10 w-10 text-zinc-700" />

      <h3 className="text-lg font-medium text-white">
        No notifications
      </h3>

      <p className="mt-2 text-center text-sm text-zinc-500">
        You're all caught up.
      </p>
    </div>
  );
}