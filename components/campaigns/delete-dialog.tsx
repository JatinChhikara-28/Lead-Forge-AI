"use client";
import { useState } from "react";
import { Loader2, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import {
  Campaign,
  deleteCampaign,
} from "@/lib/campaigns";

interface DeleteDialogProps {
  open: boolean;
  campaign: Campaign | null;
  onClose: () => void;
  onDeleted: () => void;
}

export function DeleteDialog({
  open,
  campaign,
  onClose,
  onDeleted,
}: DeleteDialogProps) {
  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  if (!open || !campaign) return null;

  async function handleDelete() {
    try {
      setLoading(true);
      setError("");

      await deleteCampaign(campaign.id);

      onDeleted();
      onClose();
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete campaign."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

      <Card className="w-full max-w-md border-white/10 p-8">

        <div className="flex justify-center">

          <div className="rounded-full bg-red-500/10 p-4">

            <TriangleAlert className="h-8 w-8 text-red-400" />

          </div>

        </div>

        <h2 className="mt-6 text-center text-2xl font-semibold text-white">
          Delete Campaign
        </h2>

        <p className="mt-4 text-center text-sm leading-6 text-zinc-400">

          Are you sure you want to permanently delete

          <span className="font-semibold text-white">
            {" "}
            {campaign.name}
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
            variant="danger"
            disabled={loading}
            onClick={handleDelete}
          >
            {loading && (
              <Loader2 className="size-4 animate-spin" />
            )}

            Delete Campaign

          </Button>

        </div>

      </Card>

    </div>
  );
}