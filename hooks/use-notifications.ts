"use client";

import { useCallback, useEffect, useState } from "react";

import {
  deleteNotification,
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/lib/notifications";

import type { Notification } from "@/types/notification";

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getNotifications();

      setNotifications(response.notifications);
      setUnreadCount(response.unread_count);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  async function markRead(id: string) {
    await markNotificationRead(id);

    setNotifications((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              read: true,
            }
          : item
      )
    );

    setUnreadCount((count) => Math.max(0, count - 1));
  }

  async function markAllRead() {
    await markAllNotificationsRead();

    setNotifications((items) =>
      items.map((item) => ({
        ...item,
        read: true,
      }))
    );

    setUnreadCount(0);
  }

  async function remove(id: string) {
    await deleteNotification(id);

    setNotifications((items) =>
      items.filter((item) => item.id !== id)
    );
  }

  return {
    notifications,
    unreadCount,
    loading,
    refresh: loadNotifications,
    markRead,
    markAllRead,
    remove,
  };
}