"use client";

import { useState } from "react";

import {
  AlertTriangle,
  Loader2,
} from "lucide-react";

import { deleteAutomation } from "@/lib/automations";
import type { Automation } from "@/types/automation";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface DeleteAutomationDialogProps {
  open: boolean;

  automation: Automation | null;

  onClose: () => void;

  onDeleted: () => void;
}

export function DeleteAutomationDialog({
  open,
  automation,
  onClose,
  onDeleted,
}: DeleteAutomationDialogProps) {
  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  if (!open || !automation) return null;

  async function handleDelete() {
    try {
      setLoading(true);
      setError("");

      await deleteAutomation(
        automation.id,
      );

      onDeleted();
      onClose();
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete automation."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

      <Card className="w-full max-w-md border-white/10 p-8">

        <div className="flex justify-center">

          <div className="rounded-full bg-red-500/10 p-4">

            <AlertTriangle className="h-8 w-8 text-red-400" />

          </div>

        </div>

        <h2 className="mt-6 text-center text-2xl font-semibold text-white">
          Delete Automation
        </h2>

        <p className="mt-4 text-center text-sm leading-6 text-zinc-400">

          Are you sure you want to permanently delete

          <span className="font-semibold text-white">
            {" "}
            {automation.name}
          </span>

          ?

          <br />

          This action cannot be undone.

        </p>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="mt-8 flex justify-end gap-3">

          <Button
            variant="secondary"
            disabled={loading}
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            variant="destructive"
            disabled={loading}
            onClick={handleDelete}
          >
            {loading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}

            Delete
          </Button>

        </div>

      </Card>

    </div>
  );
}