"use client";

import { useState } from "react";
import { importLeads } from "@/lib/lead-import";
import { Loader2, Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { CsvDropzone } from "./csv-dropzone";

interface ImportLeadsDialogProps {
  open: boolean;

  onClose: () => void;

  onImported: () => Promise<void>;
}

export default function ImportLeadsDialog({
  open,
  onClose,
  onImported,
}: ImportLeadsDialogProps) {
  const [file, setFile] = useState<File | null>(null);

  const [skipDuplicates, setSkipDuplicates] = useState(true);

  const [updateExisting, setUpdateExisting] = useState(true);

  const [runAIQualification, setRunAIQualification] = useState(false);

  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");

  if (!open) return null;

  async function handleImport() {
    if (!file) return;

    try {
      setUploading(true);
      setError("");

      const formData = new FormData();

      formData.append("file", file);

      formData.append("skip_duplicates", String(skipDuplicates));

      formData.append("update_existing", String(updateExisting));

      formData.append("run_ai", String(runAIQualification));

      const result = await importLeads(formData);

      if (!result.success) {
        throw new Error("Import failed");
      }

      await onImported();

      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to import CSV.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <Card className="w-full max-w-2xl border-white/10 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Import Leads</h2>

            <p className="mt-2 text-sm text-zinc-500">
              Upload a CSV containing your leads.
            </p>
          </div>

          <button onClick={onClose}>
            <X className="size-5 text-zinc-500" />
          </button>
        </div>

        <div className="mt-8">
          <CsvDropzone file={file} onFileSelected={setFile} />
        </div>

        <div className="mt-8 space-y-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={skipDuplicates}
              onChange={(e) => setSkipDuplicates(e.target.checked)}
            />

            <span className="text-sm text-white">Skip duplicate emails</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={updateExisting}
              onChange={(e) => setUpdateExisting(e.target.checked)}
            />

            <span className="text-sm text-white">Update existing leads</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={runAIQualification}
              onChange={(e) => setRunAIQualification(e.target.checked)}
            />

            <span className="text-sm text-white">
              Run AI qualification after import
            </span>
          </label>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="mt-8 flex justify-end gap-3">
          <Button variant="secondary" disabled={uploading} onClick={onClose}>
            Cancel
          </Button>

          <Button disabled={!file || uploading} onClick={handleImport}>
            {uploading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Importing...
              </>
            ) : (
              <>
                <Upload className="mr-2 size-4" />
                Import Leads
              </>
            )}
          </Button>
        </div>
      </Card>
    </div>
  );
}
