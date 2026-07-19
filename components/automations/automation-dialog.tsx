"use client";

import { useEffect, useState } from "react";

import {
  X,
  Loader2,
} from "lucide-react";

import {
  createAutomation,
  updateAutomation,
} from "@/lib/automations";

import type {
  Automation,
  AutomationProvider,
} from "@/types/automation";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Props {
  open: boolean;

  automation: Automation | null;

  onClose: () => void;

  onSuccess: () => void;
}

const providers: AutomationProvider[] = [
  "Internal",
  "Webhook",
  "n8n",
  "Zapier",
  "Make",
  "Pipedream",
];

const triggers = [
  "Lead Created",
  "Lead Updated",
  "Campaign Completed",
  "Schedule",
];

const actions = [
  "Webhook",
  "Email",
  "AI Qualification",
  "CRM Sync",
  "Slack",
];

export function AutomationDialog({
  open,
  automation,
  onClose,
  onSuccess,
}: Props) {
  const editing = automation !== null;

  const [loading, setLoading] =
    useState(false);

  const [name, setName] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [trigger, setTrigger] =
    useState(triggers[0]);

  const [action, setAction] =
    useState(actions[0]);

  const [provider, setProvider] =
    useState<AutomationProvider>(
      "Internal",
    );

  const [enabled, setEnabled] =
    useState(true);

  useEffect(() => {
    if (!automation) {
      setName("");
      setDescription("");
      setTrigger(triggers[0]);
      setAction(actions[0]);
      setProvider("Internal");
      setEnabled(true);
      return;
    }

    setName(automation.name);
    setDescription(
      automation.description,
    );
    setTrigger(automation.trigger);
    setAction(automation.action);
    setProvider(
      automation.provider,
    );
    setEnabled(
      automation.enabled,
    );
  }, [automation]);

  if (!open) return null;

  async function handleSave() {
    if (!name.trim()) return;

    try {
      setLoading(true);

      const payload = {
        name,
        description,
        trigger,
        action,
        provider,
        enabled,
      };

      if (editing) {
        await updateAutomation(
          automation.id,
          payload,
        );
      } else {
        await createAutomation(
          payload,
        );
      }

      onSuccess();
      onClose();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

      <Card className="w-full max-w-2xl border-white/10 p-8">

        <div className="mb-8 flex items-center justify-between">

          <h2 className="text-2xl font-semibold text-white">

            {editing
              ? "Edit Automation"
              : "New Automation"}

          </h2>

          <button onClick={onClose}>
            <X className="size-5 text-zinc-500" />
          </button>

        </div>

        <div className="space-y-6">

          <div>

            <label className="mb-2 block text-sm text-zinc-400">
              Name
            </label>

            <input
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value,
                )
              }
              className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-white outline-none"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm text-zinc-400">
              Description
            </label>

            <textarea
              rows={3}
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value,
                )
              }
              className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-white outline-none"
            />

          </div>

          <div className="grid grid-cols-3 gap-4">

            <select
              value={trigger}
              onChange={(e) =>
                setTrigger(
                  e.target.value,
                )
              }
              className="rounded-lg border border-white/10 bg-white/5 p-3 text-white"
            >
              {triggers.map((t) => (
                <option
                  key={t}
                  className="bg-zinc-900"
                >
                  {t}
                </option>
              ))}
            </select>

            <select
              value={action}
              onChange={(e) =>
                setAction(
                  e.target.value,
                )
              }
              className="rounded-lg border border-white/10 bg-white/5 p-3 text-white"
            >
              {actions.map((a) => (
                <option
                  key={a}
                  className="bg-zinc-900"
                >
                  {a}
                </option>
              ))}
            </select>

            <select
              value={provider}
              onChange={(e) =>
                setProvider(
                  e.target
                    .value as AutomationProvider,
                )
              }
              className="rounded-lg border border-white/10 bg-white/5 p-3 text-white"
            >
              {providers.map((p) => (
                <option
                  key={p}
                  className="bg-zinc-900"
                >
                  {p}
                </option>
              ))}
            </select>

          </div>

          <label className="flex items-center gap-3 text-white">

            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) =>
                setEnabled(
                  e.target.checked,
                )
              }
            />

            Enable automation

          </label>

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            onClick={handleSave}
            disabled={loading}
          >
            {loading && (
              <Loader2 className="mr-2 size-4 animate-spin" />
            )}

            {editing
              ? "Save Changes"
              : "Create Automation"}

          </Button>

        </div>

      </Card>

    </div>
  );
}