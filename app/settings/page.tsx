"use client";

import { useEffect, useState } from "react";

import {
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Save,
  Workflow,
  Search,
  BrainCircuit,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";

interface SettingsForm {
  gemini_api_key: string;
  groq_api_key: string;
  search_api_key: string;
  n8n_webhook_url: string;
}

const DEFAULT_SETTINGS: SettingsForm = {
  gemini_api_key: "",
  groq_api_key: "",
  search_api_key: "",
  n8n_webhook_url: "",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsForm>(DEFAULT_SETTINGS);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [showGemini, setShowGemini] = useState(false);

  const [showGroq, setShowGroq] = useState(false);

  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      setLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/settings`);

      if (res.ok) {
        const data = await res.json();

        setSettings({
          ...DEFAULT_SETTINGS,
          ...data,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function saveSettings() {
    try {
      setSaving(true);
      setMessage("");

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/settings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(settings),
      });

      if (!res.ok) {
        throw new Error("Unable to save settings.");
      }

      setMessage("Settings saved successfully.");
    } catch (err) {
      console.error(err);

      setMessage("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  }

  function updateField(key: keyof SettingsForm, value: string) {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Manage providers, automation and API credentials."
      />

      <Card className="border-white/10 bg-[#0d1117] p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">
            <BrainCircuit className="h-6 w-6 text-violet-400" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">AI Providers</h2>

            <p className="text-sm text-zinc-500">
              Configure API keys used for AI enrichment.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <PasswordField
            label="Gemini API Key"
            value={settings.gemini_api_key}
            visible={showGemini}
            onToggle={() => setShowGemini(!showGemini)}
            onChange={(v) => updateField("gemini_api_key", v)}
          />

          <PasswordField
            label="Groq API Key"
            value={settings.groq_api_key}
            visible={showGroq}
            onToggle={() => setShowGroq(!showGroq)}
            onChange={(v) => updateField("groq_api_key", v)}
          />
        </div>
      </Card>
      <Card className="border-white/10 bg-[#0d1117] p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
            <Search className="h-6 w-6 text-cyan-400" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Search Provider
            </h2>

            <p className="text-sm text-zinc-500">
              Configure your search API provider.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <PasswordField
            label="Search API Key"
            value={settings.search_api_key}
            visible={showSearch}
            onToggle={() => setShowSearch(!showSearch)}
            onChange={(v) => updateField("search_api_key", v)}
          />
        </div>
      </Card>

      <Card className="border-white/10 bg-[#0d1117] p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
            <Workflow className="h-6 w-6 text-emerald-400" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">Automation</h2>

            <p className="text-sm text-zinc-500">Configure your n8n webhook.</p>
          </div>
        </div>

        <div className="mt-8">
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            n8n Webhook URL
          </label>

          <Input
            type="url"
            placeholder="https://your-n8n-instance/webhook/..."
            value={settings.n8n_webhook_url}
            onChange={(e) => updateField("n8n_webhook_url", e.target.value)}
          />
        </div>
      </Card>

      {message && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            message.includes("success")
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
              : "border-red-500/30 bg-red-500/10 text-red-400"
          }`}
        >
          {message}
        </div>
      )}

      <div className="flex justify-end">
        <Button
          onClick={saveSettings}
          disabled={saving}
          className="min-w-[180px]"
        >
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Settings
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

interface PasswordFieldProps {
  label: string;
  value: string;
  visible: boolean;
  onToggle: () => void;
  onChange: (value: string) => void;
}

function PasswordField({
  label,
  value,
  visible,
  onToggle,
  onChange,
}: PasswordFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

      <div className="relative">
        <Input
          type={visible ? "text" : "password"}
          value={value}
          placeholder={`Enter ${label}`}
          onFocus={(e) => {
            if (e.target.value.includes("*")) {
              onChange("");
            }
          }}
          onChange={(e) => onChange(e.target.value)}
          className="pr-12"
        />

        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}
