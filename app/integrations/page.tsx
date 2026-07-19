import {
  Bot,
  CheckCircle2,
  Database,
  Mail,
  Network,
  Webhook,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

const integrated = [
  {
    name: "Supabase",
    description:
      "Primary database used to securely store leads, scraping jobs, campaigns and application data.",
    icon: Database,
    status: "Connected",
  },
];

const futureIntegrations = [
  {
    name: "n8n",
    description:
      "Automate lead enrichment, CRM sync, cold email workflows and custom pipelines.",
    icon: Network,
  },
  {
    name: "AI Provider",
    description:
      "Connect Gemini, Groq, OpenAI or another LLM provider for AI-powered enrichment.",
    icon: Bot,
  },
  {
    name: "Email Provider",
    description:
      "Integrate Amazon SES, SendGrid, Resend, Mailgun or SMTP providers.",
    icon: Mail,
  },
  {
    name: "Custom Webhook",
    description:
      "Push lead events and automation updates to external applications.",
    icon: Webhook,
  },
];

export default function IntegrationsPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Integrations"
        description="Services connected to LeadForge AI and upcoming integrations."
      />

      {/* ====================================================== */}
      {/* INTEGRATED */}
      {/* ====================================================== */}

      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Integrated
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Services currently connected and powering your workspace.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {integrated.map((integration) => {
            const Icon = integration.icon;

            return (
              <Card
                key={integration.name}
                className="border-white/10 p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">
                    <Icon className="h-6 w-6 text-violet-400" />
                  </div>

                  <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />

                    <span className="text-xs font-medium text-emerald-400">
                      {integration.status}
                    </span>
                  </div>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-white">
                  {integration.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {integration.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ====================================================== */}
      {/* FUTURE INTEGRATIONS */}
      {/* ====================================================== */}

      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Future Integrations
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Planned integrations that will be available in future releases.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {futureIntegrations.map((integration) => {
            const Icon = integration.icon;

            return (
              <Card
                key={integration.name}
                className="
                  border
                  border-dashed
                  border-white/10
                  p-6
                  transition-all
                  duration-200
                  hover:border-violet-500/40
                  hover:bg-white/[0.02]
                "
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04]">
                    <Icon className="h-6 w-6 text-violet-400" />
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-500">
                    Coming Soon
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-white">
                  {integration.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {integration.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}