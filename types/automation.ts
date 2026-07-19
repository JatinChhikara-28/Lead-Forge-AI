export type AutomationStatus =
  | "Running"
  | "Paused"
  | "Disabled"
  | "Failed"
  | "Waiting";

export type AutomationProvider =
  | "Internal"
  | "Webhook"
  | "n8n"
  | "Zapier"
  | "Make"
  | "Pipedream";

export interface Automation {
  id: string;

  name: string;

  description: string;

  trigger: string;

  action: string;

  provider: AutomationProvider;

  status: AutomationStatus;

  enabled: boolean;

  last_run: string | null;

  next_run: string | null;

  success_count: number;

  failure_count: number;

  created_at: string;

  updated_at: string;
}

export interface AutomationSummary {
  total: number;

  running: number;

  paused: number;

  disabled: number;

  failed: number;

  total_runs: number;

  success_rate: number;
}

export interface CreateAutomationRequest {
  name: string;

  description: string;

  trigger: string;

  action: string;

  provider: AutomationProvider;

  enabled: boolean;
}

export interface UpdateAutomationRequest {
  name?: string;

  description?: string;

  trigger?: string;

  action?: string;

  provider?: AutomationProvider;

  enabled?: boolean;

  status?: AutomationStatus;
}

export interface AutomationRun {
  id: string;

  automation_id: string;

  status: "Success" | "Failed" | "Running";

  message: string;

  duration_ms: number;

  created_at: string;
}