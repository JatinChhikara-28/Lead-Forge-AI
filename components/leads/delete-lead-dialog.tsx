"use client";

import { useState } from "react";

import { Loader2, Trash2 } from "lucide-react";

import type { Lead } from "@/lib/api";
import { deleteLead } from "@/lib/api";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { toast } from "sonner";

interface DeleteLeadDialogProps {
  lead: Lead | null;

  open: boolean;

  onClose: () => void;

  onDeleted: (leadId: string) => void;
}

export default function DeleteLeadDialog({
  lead,
  open,
  onClose,
  onDeleted,
}: DeleteLeadDialogProps) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!lead) return;

    try {
      setLoading(true);

      await deleteLead(lead.id);

      toast.success("Lead deleted successfully.");

      onDeleted(lead.id);

      onClose();
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete lead.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={(value) => !value && onClose()}>
      <AlertDialogContent className="border-white/10 bg-zinc-950 text-white">
        <AlertDialogHeader>
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10">
            <Trash2 className="h-7 w-7 text-red-400" />
          </div>

          <AlertDialogTitle className="text-center text-xl">
            Delete Lead
          </AlertDialogTitle>

          <AlertDialogDescription className="text-center text-zinc-400">
            Are you sure you want to permanently delete
            <span className="mx-1 font-semibold text-white">
              "{lead?.business_name ?? "this lead"}"
            </span>
            ?
            <br />
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel
            type="button"
            disabled={loading}
            onClick={(e) => {
              e.preventDefault();
              onClose();
            }}
            className="border-white/10 bg-transparent text-white hover:bg-white/5"
          >
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            disabled={loading}
            onClick={(e) => {
              e.preventDefault();
              handleDelete();
            }}
            className="bg-red-600 hover:bg-red-700"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Lead
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
