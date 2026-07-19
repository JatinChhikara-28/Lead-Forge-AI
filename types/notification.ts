export type NotificationType =
  | "success"
  | "info"
  | "warning"
  | "error";

export interface Notification {
  id: string;

  title: string;

  message: string;

  type: NotificationType;

  read: boolean;

  created_at: string;

  action_url?: string;

  metadata?: Record<string, unknown>;
}