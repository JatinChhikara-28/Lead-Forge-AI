"use client";

import { useRef, useState } from "react";

import {
  FileSpreadsheet,
  Upload,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface CsvDropzoneProps {
  file: File | null;

  onFileSelected: (
    file: File | null,
  ) => void;
}

const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

export function CsvDropzone({
  file,
  onFileSelected,
}: CsvDropzoneProps) {
  const inputRef =
    useRef<HTMLInputElement>(null);

  const [dragging, setDragging] =
    useState(false);

  const [error, setError] =
    useState("");

  function validateFile(
    selectedFile: File,
  ) {
    setError("");

    if (
      !selectedFile.name
        .toLowerCase()
        .endsWith(".csv")
    ) {
      setError(
        "Please select a CSV file.",
      );
      return;
    }

    if (
      selectedFile.size >
      MAX_FILE_SIZE
    ) {
      setError(
        "Maximum file size is 25 MB.",
      );
      return;
    }

    onFileSelected(selectedFile);
  }

  function handleBrowse(
    e: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selected =
      e.target.files?.[0];

    if (!selected) return;

    validateFile(selected);
  }

  function handleDrop(
    e: React.DragEvent<HTMLDivElement>,
  ) {
    e.preventDefault();

    setDragging(false);

    const selected =
      e.dataTransfer.files[0];

    if (!selected) return;

    validateFile(selected);
  }

  return (
    <div className="space-y-4">

      <div
        onDragEnter={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragging(false);
        }}
        onDragOver={(e) =>
          e.preventDefault()
        }
        onDrop={handleDrop}
        onClick={() =>
          inputRef.current?.click()
        }
        className={`
          cursor-pointer
          rounded-2xl
          border-2
          border-dashed
          p-10
          transition-all
          duration-200

          ${
            dragging
              ? "border-violet-500 bg-violet-500/10"
              : "border-white/10 hover:border-violet-500/40 hover:bg-white/[0.02]"
          }
        `}
      >
        <input
          ref={inputRef}
          hidden
          type="file"
          accept=".csv,text/csv"
          onChange={handleBrowse}
        />

        {!file ? (
          <div className="flex flex-col items-center">

            <div className="mb-5 rounded-full bg-violet-500/10 p-5">

              <Upload className="h-8 w-8 text-violet-400" />

            </div>

            <h3 className="text-lg font-medium text-white">
              Drag & Drop CSV
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              or click to browse your computer
            </p>

            <div className="mt-6 rounded-lg bg-white/5 px-4 py-2 text-xs text-zinc-500">
              Supports .csv files up to
              25 MB
            </div>

          </div>
        ) : (
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5">

            <div className="flex items-center gap-4">

              <div className="rounded-lg bg-emerald-500/10 p-3">

                <FileSpreadsheet className="h-6 w-6 text-emerald-400" />

              </div>

              <div>

                <h4 className="font-medium text-white">
                  {file.name}
                </h4>

                <p className="mt-1 text-sm text-zinc-500">
                  {(
                    file.size /
                    1024 /
                    1024
                  ).toFixed(2)}
                  {" MB"}
                </p>

              </div>

            </div>

            <Button
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();

                onFileSelected(null);

                if (inputRef.current) {
                  inputRef.current.value =
                    "";
                }
              }}
            >
              <X className="size-4" />
            </Button>

          </div>
        )}

      </div>

      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

    </div>
  );
}