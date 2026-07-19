"use client";

import { Bell } from "lucide-react";

import type { Notification } from "@/types/notification";

import { NotificationItem } from "./notification-item";
import { NotificationEmpty } from "./notification-empty";
import { NotificationSkeleton } from "./notification-skeleton";

interface NotificationPanelProps {
  open: boolean;

  loading: boolean;

  notifications: Notification[];

  unreadCount: number;

  onClose: () => void;

  onRead: (id: string) => void;

  onDelete: (id: string) => void;

  onMarkAllRead: () => void;
}

export function NotificationPanel({
  open,
  loading,
  notifications,
  unreadCount,
  onClose,
  onRead,
  onDelete,
  onMarkAllRead,
}: NotificationPanelProps) {
  if (!open) return null;

  return (
    <>
      {/* Backdrop */}

      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Panel */}

      <div
        className="
          absolute
          right-0
          top-14
          z-50
          w-[420px]
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#090b11]
          shadow-2xl
        "
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <Bell className="size-5 text-violet-400" />

            <div>
              <h3 className="font-semibold text-white">
                Notifications
              </h3>

              <p className="text-xs text-zinc-500">
                {unreadCount} unread
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={onMarkAllRead}
              className="
                text-xs
                font-medium
                text-violet-400
                transition
                hover:text-violet-300
              "
            >
              Mark all read
            </button>
          )}
        </div>

        {/* Body */}

        <div className="max-h-[520px] overflow-y-auto">
          {loading ? (
            <NotificationSkeleton />
          ) : notifications.length === 0 ? (
            <NotificationEmpty />
          ) : (
            notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onRead={onRead}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}