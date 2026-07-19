"use client";

import {
  AlertCircle,
  CheckCircle2,
  Info,
  Trash2,
  TriangleAlert,
} from "lucide-react";

import type { Notification } from "@/types/notification";

interface NotificationItemProps {
  notification: Notification;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NotificationItem({
  notification,
  onRead,
  onDelete,
}: NotificationItemProps) {
  const icon = getIcon(notification.type);

  const formattedTime = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(notification.created_at));

  return (
    <div
      onClick={() => {
        if (!notification.read) {
          onRead(notification.id);
        }
      }}
      className="
        group
        flex
        cursor-pointer
        items-start
        gap-4
        border-b
        border-white/5
        px-4
        py-4
        transition
        hover:bg-white/5
      "
    >
      {/* Icon */}

      <div className="mt-0.5 text-violet-400">
        {icon}
      </div>

      {/* Content */}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate font-medium text-white">
            {notification.title}
          </p>

          {!notification.read && (
            <span className="size-2 rounded-full bg-violet-500" />
          )}
        </div>

        <p className="mt-1 text-sm text-zinc-400">
          {notification.message}
        </p>

        <p className="mt-2 text-xs text-zinc-600">
          {formattedTime}
        </p>
      </div>

      {/* Delete */}

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(notification.id);
        }}
        className="
          opacity-0
          transition
          group-hover:opacity-100
          text-zinc-500
          hover:text-red-400
        "
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

function getIcon(type: Notification["type"]) {
  switch (type) {
    case "success":
      return <CheckCircle2 size={18} />;

    case "warning":
      return <TriangleAlert size={18} />;

    case "error":
      return <AlertCircle size={18} />;

    default:
      return <Info size={18} />;
  }
}