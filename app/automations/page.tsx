"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  Bot,
  Loader2,
  Plus,
} from "lucide-react";

import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import {
  Automation,
  AutomationRun,
  AutomationSummary,
} from "@/types/automation";

import {
  getAutomations,
  getAutomationHistory,
  getAutomationSummary,
  runAutomation,
  toggleAutomation,
} from "@/lib/automations";

import { AutomationStats } from "@/components/automations/automation-stats";
import { AutomationFilters } from "@/components/automations/automation-filters";
import { AutomationCard } from "@/components/automations/automation-card";
import { AutomationDialog } from "@/components/automations/automation-dialog";
import { DeleteAutomationDialog } from "@/components/automations/delete-automation-dialog";
import { AutomationHistoryDialog } from "@/components/automations/automation-history-dialog";

export default function AutomationsPage() {
  const [automations, setAutomations] =
    useState<Automation[]>([]);

  const [summary, setSummary] =
    useState<AutomationSummary | null>(
      null,
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [historyOpen, setHistoryOpen] =
    useState(false);

  const [selectedAutomation, setSelectedAutomation] =
    useState<Automation | null>(
      null,
    );

  const [history, setHistory] =
    useState<AutomationRun[]>([]);

  const [historyLoading, setHistoryLoading] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [triggerFilter, setTriggerFilter] =
    useState("All");

  const [providerFilter, setProviderFilter] =
    useState("All");

  const loadAutomations =
    useCallback(async () => {
      try {
        setLoading(true);
        setError("");

        const [
          automationData,
          summaryData,
        ] = await Promise.all([
          getAutomations(),
          getAutomationSummary(),
        ]);

        setAutomations(
          automationData,
        );

        setSummary(summaryData);
      } catch (err) {
        console.error(err);

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load automations.",
        );
      } finally {
        setLoading(false);
      }
    }, []);

  useEffect(() => {
    loadAutomations();
  }, [loadAutomations]);

  const filteredAutomations =
    useMemo(() => {
      return automations.filter(
        (automation) => {
          const matchesSearch =
            automation.name
              .toLowerCase()
              .includes(
                search.toLowerCase(),
              );

          const matchesStatus =
            statusFilter === "All"
              ? true
              : automation.status ===
                statusFilter;

          const matchesTrigger =
            triggerFilter === "All"
              ? true
              : automation.trigger ===
                triggerFilter;

          const matchesProvider =
            providerFilter === "All"
              ? true
              : automation.provider ===
                providerFilter;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesTrigger &&
            matchesProvider
          );
        },
      );
    }, [
      automations,
      search,
      statusFilter,
      triggerFilter,
      providerFilter,
    ]);

  const statuses = useMemo(() => {
    return [
      "All",
      ...new Set(
        automations.map(
          (a) => a.status,
        ),
      ),
    ];
  }, [automations]);

  const triggers = useMemo(() => {
    return [
      "All",
      ...new Set(
        automations.map(
          (a) => a.trigger,
        ),
      ),
    ];
  }, [automations]);

  const providers = useMemo(() => {
    return [
      "All",
      ...new Set(
        automations.map(
          (a) => a.provider,
        ),
      ),
    ];
  }, [automations]);
  async function handleToggle(
    automation: Automation,
  ) {
    try {
      await toggleAutomation(
        automation.id,
      );

      await loadAutomations();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleRun(
    automation: Automation,
  ) {
    try {
      await runAutomation(
        automation.id,
      );

      await loadAutomations();
    } catch (err) {
      console.error(err);
    }
  }

  async function openHistory(
    automation: Automation,
  ) {
    try {
      setSelectedAutomation(
        automation,
      );

      setHistoryOpen(true);

      setHistoryLoading(true);

      const runs =
        await getAutomationHistory(
          automation.id,
        );

      setHistory(runs);
    } catch (err) {
      console.error(err);
    } finally {
      setHistoryLoading(false);
    }
  }

  return (
    <div className="space-y-8">

      <PageHeader
        title="Automations"
        description="Create, manage and monitor automation workflows."
        action={
          <Button
            onClick={() => {
              setSelectedAutomation(
                null,
              );

              setDialogOpen(true);
            }}
          >
            <Plus className="mr-2 size-4" />
            New Automation
          </Button>
        }
      />

      {summary && (
        <AutomationStats
          summary={summary}
        />
      )}

      <AutomationFilters
        search={search}
        status={statusFilter}
        trigger={triggerFilter}
        provider={providerFilter}
        statuses={statuses}
        triggers={triggers}
        providers={providers}
        loading={loading}
        onSearchChange={
          setSearch
        }
        onStatusChange={
          setStatusFilter
        }
        onTriggerChange={
          setTriggerFilter
        }
        onProviderChange={
          setProviderFilter
        }
        onRefresh={
          loadAutomations
        }
        onReset={() => {
          setSearch("");
          setStatusFilter("All");
          setTriggerFilter(
            "All",
          );
          setProviderFilter(
            "All",
          );
        }}
      />

      {loading ? (

        <div className="grid gap-6">

          {Array.from({
            length: 5,
          }).map((_, index) => (

            <Card
              key={index}
              className="h-44 animate-pulse border-white/10 bg-white/[0.02]"
            />

          ))}

        </div>

      ) : error ? (

        <Card className="border-red-500/20 bg-red-500/10 p-8">

          <div className="flex items-start gap-4">

            <AlertTriangle className="mt-0.5 h-6 w-6 text-red-400" />

            <div>

              <h3 className="font-semibold text-red-300">
                Failed to load automations
              </h3>

              <p className="mt-2 text-sm text-red-200">
                {error}
              </p>

              <Button
                className="mt-6"
                onClick={
                  loadAutomations
                }
              >
                Try Again
              </Button>

            </div>

          </div>

        </Card>

      ) : filteredAutomations.length ===
        0 ? (

        <Card className="flex flex-col items-center justify-center border-dashed border-white/10 py-24">

          <Bot className="mb-6 h-16 w-16 text-zinc-600" />

          <h2 className="text-xl font-semibold text-white">
            No Automations Found
          </h2>

          <p className="mt-2 max-w-md text-center text-zinc-500">
            Create your first automation or
            change the current filters.
          </p>

          <Button
            className="mt-8"
            onClick={() => {
              setSelectedAutomation(
                null,
              );

              setDialogOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Automation
          </Button>

        </Card>

      ) : (

        <div className="grid gap-6">
                     {filteredAutomations.map(
            (automation) => (
              <AutomationCard
                key={automation.id}
                automation={automation}
                onConfigure={() => {
                  setSelectedAutomation(
                    automation,
                  );

                  setDialogOpen(true);
                }}
                onDelete={() => {
                  setSelectedAutomation(
                    automation,
                  );

                  setDeleteOpen(true);
                }}
                onRun={() =>
                  handleRun(
                    automation,
                  )
                }
                onHistory={() =>
                  openHistory(
                    automation,
                  )
                }
                onToggle={() =>
                  handleToggle(
                    automation,
                  )
                }
              />
            ),
          )}
        </div>

      )}

      <AutomationDialog
        open={dialogOpen}
        automation={
          selectedAutomation
        }
        onClose={() => {
          setDialogOpen(false);
          setSelectedAutomation(
            null,
          );
        }}
        onSuccess={
          loadAutomations
        }
      />

      <DeleteAutomationDialog
        open={deleteOpen}
        automation={
          selectedAutomation
        }
        onClose={() => {
          setDeleteOpen(false);
          setSelectedAutomation(
            null,
          );
        }}
        onDeleted={
          loadAutomations
        }
      />

      <AutomationHistoryDialog
        open={historyOpen}
        automation={
          selectedAutomation
        }
        history={history}
        loading={
          historyLoading
        }
        onClose={() => {
          setHistoryOpen(false);

          setSelectedAutomation(
            null,
          );

          setHistory([]);
        }}
        onRefresh={async () => {
          if (
            !selectedAutomation
          )
            return;

          try {
            setHistoryLoading(
              true,
            );

            const runs =
              await getAutomationHistory(
                selectedAutomation.id,
              );

            setHistory(
              runs,
            );
          } catch (err) {
            console.error(
              err,
            );
          } finally {
            setHistoryLoading(
              false,
            );
          }
        }}
      />
          </div>
  );
}