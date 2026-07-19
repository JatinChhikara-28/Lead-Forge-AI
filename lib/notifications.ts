import { apiFetch } from "@/lib/api";
import type { Notification } from "@/types/notification";

export interface NotificationsResponse {
  notifications: Notification[];
  unread_count: number;
}

export async function getNotifications() {
  return apiFetch<NotificationsResponse>("/notifications", {
    cache: "no-store",
  });
}

export async function markNotificationRead(id: string) {
  return apiFetch(`/notifications/${id}/read`, {
    method: "PATCH",
  });
}

export async function markAllNotificationsRead() {
  return apiFetch("/notifications/read-all", {
    method: "PATCH",
  });
}

export async function deleteNotification(id: string) {
  return apiFetch(`/notifications/${id}`, {
    method: "DELETE",
  });
}