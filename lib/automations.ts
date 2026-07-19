import { apiFetch } from "@/lib/api";

import type {
  Automation,
  AutomationSummary,
  AutomationRun,
  CreateAutomationRequest,
  UpdateAutomationRequest,
} from "@/types/automation";

export async function getAutomations(): Promise<Automation[]> {
  return apiFetch<Automation[]>("/automations");
}

export async function getAutomation(
  id: string,
): Promise<Automation> {
  return apiFetch<Automation>(`/automations/${id}`);
}

export async function getAutomationSummary(): Promise<AutomationSummary> {
  return apiFetch<AutomationSummary>(
    "/automations/summary",
  );
}

export async function createAutomation(
  data: CreateAutomationRequest,
): Promise<Automation> {
  return apiFetch<Automation>("/automations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAutomation(
  id: string,
  data: UpdateAutomationRequest,
): Promise<Automation> {
  return apiFetch<Automation>(
    `/automations/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

export async function deleteAutomation(
  id: string,
): Promise<void> {
  await apiFetch(`/automations/${id}`, {
    method: "DELETE",
  });
}

export async function toggleAutomation(
  id: string,
): Promise<Automation> {
  return apiFetch<Automation>(
    `/automations/${id}/toggle`,
    {
      method: "POST",
    },
  );
}

export async function runAutomation(
  id: string,
): Promise<AutomationRun> {
  return apiFetch<AutomationRun>(
    `/automations/${id}/run`,
    {
      method: "POST",
    },
  );
}

export async function getAutomationHistory(
  id: string,
): Promise<AutomationRun[]> {
  return apiFetch<AutomationRun[]>(
    `/automations/${id}/history`,
  );
}