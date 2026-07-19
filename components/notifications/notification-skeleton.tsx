"use client";

export function NotificationSkeleton() {
  return (
    <div className="divide-y divide-white/5">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse px-4 py-4"
        >
          <div className="mb-3 h-4 w-40 rounded bg-white/10" />

          <div className="mb-2 h-3 w-full rounded bg-white/5" />

          <div className="h-3 w-2/3 rounded bg-white/5" />
        </div>
      ))}
    </div>
  );
}