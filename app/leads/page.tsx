"use client";

import { useCallback, useEffect, useState } from "react";

import { Download, Loader2, Plus, RefreshCw } from "lucide-react";

import { getLeads, getLeadsExportUrl, deleteLead } from "@/lib/api";

import type { Lead } from "@/lib/api";

import { LeadsTable } from "@/components/leads/leads-table";

import LeadDetailsDrawer from "@/components/leads/lead-details-drawer";

import { Button } from "@/components/ui/button";

import { Card } from "@/components/ui/card";

import { PageHeader } from "@/components/ui/page-header";

import ImportLeadsDialog from "@/components/leads/import-leads-dialog";
import DeleteLeadDialog from "@/components/leads/delete-lead-dialog";
import { toast } from "sonner";

export default function LeadsPage() {
  // ============================================================
  // STATE
  // ============================================================

  const [leads, setLeads] = useState<Lead[]>([]);

  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const [error, setError] = useState<string | null>(null);

  const [showImportDialog, setShowImportDialog] = useState(false);

  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);

  // ============================================================
  // LOAD LEADS
  // ============================================================

  const loadLeads = useCallback(async (showRefreshLoader = false) => {
    try {
      setError(null);

      if (showRefreshLoader) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const data = await getLeads();
      console.log("Frontend received:", data);

      setLeads(data);
    } catch (error) {
      console.error("Failed to load leads:", error);

      setError(
        error instanceof Error ? error.message : "Failed to load leads.",
      );
    } finally {
      setLoading(false);

      setRefreshing(false);
    }
  }, []);

  // ============================================================
  // INITIAL LOAD
  // ============================================================

  useEffect(() => {
    let cancelled = false;

    async function initialLoad() {
      try {
        setLoading(true);
        setError(null);

        const data = await getLeads();

        if (!cancelled) {
          setLeads(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load leads.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void initialLoad();

    return () => {
      cancelled = true;
    };
  }, []);

  // ============================================================
  // EXPORT CSV
  // ============================================================

  function exportCSV() {
    window.open(getLeadsExportUrl(), "_blank");
  }

  // ============================================================
  // OPEN LEAD DETAILS
  // ============================================================

  function handleLeadSelect(lead: Lead) {
    setSelectedLead(lead);
  }

  // ============================================================
  // HANDLE UPDATED LEAD
  //
  // Updates the lead locally after Approve / Reject
  // without requiring a complete page reload.
  // ============================================================

  function handleLeadUpdated(updatedLead: Lead) {
    setLeads((currentLeads) =>
      currentLeads.map((lead) =>
        lead.id === updatedLead.id ? updatedLead : lead,
      ),
    );

    setSelectedLead(updatedLead);
  }

  function handleDeleteSuccess(leadId: string) {
    setLeads((current) => current.filter((lead) => lead.id !== leadId));

    if (selectedLead?.id === leadId) {
      setSelectedLead(null);
    }

    setLeadToDelete(null);

    toast.success("Lead deleted successfully.");
  }

  async function handleDeleteLead() {
    if (!leadToDelete) return;

    try {
      await deleteLead(leadToDelete.id);
      handleDeleteSuccess(leadToDelete.id);
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete lead.");
    }
  }

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div
      className="
        space-y-8
      "
    >
      <PageHeader
        title="Leads"
        description={`${leads.length} leads discovered and stored.`}
        action={
          <div
            className="
              flex
              flex-wrap
              gap-3
            "
          >
            <Button
              variant="secondary"
              onClick={() => loadLeads(true)}
              disabled={refreshing}
            >
              <RefreshCw
                className={`
                    size-4

                    ${refreshing ? "animate-spin" : ""}
                  `}
              />
              Refresh
            </Button>

            <Button
              variant="secondary"
              onClick={exportCSV}
              disabled={leads.length === 0}
            >
              <Download
                className="
                  size-4
                "
              />
              Export CSV
            </Button>

            <Button onClick={() => setShowImportDialog(true)}>
              <Plus className="size-4" />
              Import Leads
            </Button>
          </div>
        }
      />

      {/* ======================================================
          ERROR STATE
      ====================================================== */}

      {error && (
        <Card
          className="
              border-red-500/20
              bg-red-500/5
              p-5
            "
        >
          <div
            className="
                flex
                flex-col
                gap-4
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
          >
            <div>
              <p
                className="
                    font-medium
                    text-red-300
                  "
              >
                Failed to load leads
              </p>

              <p
                className="
                    mt-1
                    text-sm
                    text-red-300/70
                  "
              >
                {error}
              </p>
            </div>

            <Button variant="secondary" onClick={() => loadLeads()}>
              Try Again
            </Button>
          </div>
        </Card>
      )}

      {/* ======================================================
          LEADS TABLE
      ====================================================== */}

      <Card
        className="
          overflow-hidden
        "
      >
        {loading ? (
          <div
            className="
                  flex
                  min-h-64
                  items-center
                  justify-center
                  p-16
                "
          >
            <Loader2
              className="
                    size-6
                    animate-spin
                    text-violet-400
                  "
            />
          </div>
        ) : leads.length === 0 ? (
          <div
            className="
                    flex
                    min-h-64
                    flex-col
                    items-center
                    justify-center
                    p-10
                    text-center
                  "
          >
            <p
              className="
                      text-base
                      font-medium
                      text-zinc-300
                    "
            >
              No leads found
            </p>

            <p
              className="
                      mt-2
                      max-w-md
                      text-sm
                      text-zinc-500
                    "
            >
              Run a scraping job to discover and store your first lead.
            </p>
          </div>
        ) : (
          <LeadsTable
            leads={leads}
            onLeadSelect={handleLeadSelect}
            onDeleteLead={setLeadToDelete}
          />
        )}
      </Card>

      {/* ======================================================
          LEAD DETAILS DRAWER
      ====================================================== */}

      <LeadDetailsDrawer
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
        onUpdated={handleLeadUpdated}
      />

      <ImportLeadsDialog
        open={showImportDialog}
        onClose={() => setShowImportDialog(false)}
        onImported={async () => {
          await loadLeads(true);
        }}
      />

      <DeleteLeadDialog
        lead={leadToDelete}
        open={leadToDelete !== null}
        onClose={() => setLeadToDelete(null)}
        onDeleted={(leadId) => {
          handleDeleteSuccess(leadId);
        }}
      />
    </div>
  );
}
