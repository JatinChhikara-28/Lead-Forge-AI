"use client";

import { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import {
  Campaign,
  createCampaign,
  updateCampaign,
} from "@/lib/campaigns";

interface CampaignDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  campaign?: Campaign | null;
}

const CHANNELS = [
  "Email",
  "WhatsApp",
  "Instagram",
  "LinkedIn",
  "AI Voice",
];

const STATUS = [
  "Draft",
  "Running",
  "Paused",
  "Completed",
];

export function CampaignDialog({
  open,
  onClose,
  onSuccess,
  campaign,
}: CampaignDialogProps) {
  const editing = !!campaign;

  const [loading, setLoading] =
    useState(false);

  const [name, setName] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [channel, setChannel] =
    useState("Email");

  const [status, setStatus] =
    useState("Draft");

  const [leadCount, setLeadCount] =
    useState(0);

  const [sentCount, setSentCount] =
    useState(0);

  const [replyCount, setReplyCount] =
    useState(0);

  const [openCount, setOpenCount] =
    useState(0);

  const [clickCount, setClickCount] =
    useState(0);

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (!campaign) {
      setName("");
      setDescription("");
      setChannel("Email");
      setStatus("Draft");
      setLeadCount(0);
      setSentCount(0);
      setReplyCount(0);
      setOpenCount(0);
      setClickCount(0);
      setError("");
      return;
    }

    setName(campaign.name);
    setDescription(
      campaign.description ?? ""
    );
    setChannel(campaign.channel);
    setStatus(campaign.status);

    setLeadCount(
      campaign.lead_count
    );

    setSentCount(
      campaign.sent_count
    );

    setReplyCount(
      campaign.reply_count
    );

    setOpenCount(
      campaign.open_count
    );

    setClickCount(
      campaign.click_count
    );

    setError("");
  }, [campaign]);

  if (!open) return null;
    async function handleSubmit() {
    if (!name.trim()) {
      setError("Campaign name is required.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload = {
        name,
        description,
        channel,
        status,
        lead_count: leadCount,
        sent_count: sentCount,
        reply_count: replyCount,
        open_count: openCount,
        click_count: clickCount,
      };

      if (editing && campaign) {
        await updateCampaign(
          campaign.id,
          payload
        );
      } else {
        await createCampaign(
          payload
        );
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to save campaign."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

      <Card className="relative w-full max-w-2xl border-white/10 p-8">

        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-lg p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
        >
          <X className="size-5" />
        </button>

        <h2 className="text-2xl font-semibold text-white">
          {editing
            ? "Edit Campaign"
            : "Create Campaign"}
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          Configure your outreach campaign.
        </p>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="mt-8 grid gap-6">

          <div>

            <label className="mb-2 block text-sm text-zinc-400">
              Campaign Name
            </label>

            <input
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="h-11 w-full rounded-xl border border-white/10 bg-zinc-950 px-4 text-white outline-none focus:border-violet-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm text-zinc-400">
              Description
            </label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className="w-full rounded-xl border border-white/10 bg-zinc-950 p-4 text-white outline-none focus:border-violet-500"
            />

          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <div>

              <label className="mb-2 block text-sm text-zinc-400">
                Channel
              </label>

              <select
                value={channel}
                onChange={(e) =>
                  setChannel(
                    e.target.value
                  )
                }
                className="h-11 w-full rounded-xl border border-white/10 bg-zinc-950 px-4 text-white"
              >
                {CHANNELS.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
              </select>

            </div>

            <div>

              <label className="mb-2 block text-sm text-zinc-400">
                Status
              </label>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value
                  )
                }
                className="h-11 w-full rounded-xl border border-white/10 bg-zinc-950 px-4 text-white"
              >
                {STATUS.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
              </select>

            </div>

          </div>

          <div className="grid gap-5 md:grid-cols-3">

            <NumberInput
              label="Leads"
              value={leadCount}
              onChange={setLeadCount}
            />

            <NumberInput
              label="Sent"
              value={sentCount}
              onChange={setSentCount}
            />

            <NumberInput
              label="Replies"
              value={replyCount}
              onChange={setReplyCount}
            />

            <NumberInput
              label="Opens"
              value={openCount}
              onChange={setOpenCount}
            />

            <NumberInput
              label="Clicks"
              value={clickCount}
              onChange={setClickCount}
            />

          </div>

        </div>

        <div className="mt-10 flex justify-end gap-3">

          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            disabled={loading}
            onClick={handleSubmit}
          >
            {loading && (
              <Loader2 className="size-4 animate-spin" />
            )}

            {editing
              ? "Update Campaign"
              : "Create Campaign"}
          </Button>

        </div>

      </Card>

    </div>
  );
}

interface NumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

function NumberInput({
  label,
  value,
  onChange,
}: NumberInputProps) {
  return (
    <div>

      <label className="mb-2 block text-sm text-zinc-400">
        {label}
      </label>

      <input
        type="number"
        value={value}
        onChange={(e) =>
          onChange(
            Number(e.target.value)
          )
        }
        className="h-11 w-full rounded-xl border border-white/10 bg-zinc-950 px-4 text-white outline-none focus:border-violet-500"
      />

    </div>
  );
}