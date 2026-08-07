"use client";

import { useRef, useState } from "react";
import {
  FileText,
  Loader2,
  Sparkles,
  Target,
  UploadCloud,
  X,
} from "lucide-react";

import { ErrorState } from "@/components/shared/ErrorState";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { resumeAnalysis } from "@/lib/fixtures/resume";
import { AnalysisResults } from "./AnalysisResults";

type FileState = { name: string; size: number } | null;

export function ResumeAnalyzer() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<FileState>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "analyzing" | "done">("idle");
  const [jobDescription, setJobDescription] = useState("");

  function handleFiles(files: FileList | null) {
    const selected = files?.[0];
    if (!selected) return;
    const isPdfOrDocx = /\.(pdf|docx)$/i.test(selected.name);
    if (!isPdfOrDocx) {
      setError("Unsupported format. Upload a PDF or DOCX file.");
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setError("File exceeds the 5MB limit.");
      return;
    }
    setError("");
    setStatus("idle");
    setFile({ name: selected.name, size: selected.size });
  }

  function analyze() {
    if (!file) {
      setError("Please attach a resume before analyzing.");
      return;
    }
    setError("");
    setStatus("analyzing");
    // Simulated local analysis; no AI backend wired yet.
    setTimeout(() => setStatus("done"), 1200);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      {/* Upload / input */}
      <section className="flex flex-col gap-6 xl:col-span-5">
        <div className="rounded-xl border border-outline-variant bg-surface-container-low p-6">
          <h2 className="text-headline-md text-on-surface">Upload Resume</h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Drag and drop your latest PDF or Word document for ATS evaluation.
          </p>

          <div
            role="button"
            tabIndex={0}
            aria-label="Upload resume file"
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFiles(e.dataTransfer.files);
            }}
            className="mt-4 flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-outline-variant bg-surface p-6 text-center outline-none transition-colors hover:border-primary focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary"
          >
            <UploadCloud className="mb-3 size-10 text-on-surface-variant" aria-hidden="true" />
            <p className="text-label-md text-on-surface">Drag &amp; drop your resume here</p>
            <p className="mt-1 mb-4 text-body-sm text-on-surface-variant">
              PDF, DOCX up to 5MB
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
            >
              Browse Files
            </Button>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.docx"
              className="sr-only"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          {error ? (
            <div className="mt-4">
              <ErrorState
                title="Upload error"
                description={error}
                action={
                  <Button type="button" variant="outline" size="sm" onClick={() => setError("")}>
                    Dismiss
                  </Button>
                }
              />
            </div>
          ) : null}

          {file ? (
            <div className="mt-4 flex items-center justify-between rounded-lg border border-outline-variant bg-surface p-2">
              <div className="flex min-w-0 items-center gap-2">
                <FileText className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="truncate text-body-sm text-on-surface">
                  {file.name}
                </span>
                <span className="shrink-0 text-label-sm text-on-surface-variant">
                  {(file.size / 1024).toFixed(0)} KB
                </span>
              </div>
              <button
                type="button"
                aria-label="Remove file"
                onClick={() => {
                  setFile(null);
                  setStatus("idle");
                }}
                className="rounded p-1 text-on-surface-variant transition-colors hover:text-destructive"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex h-full flex-col rounded-xl border border-outline-variant bg-surface-container-low p-6">
          <label htmlFor="job-description" className="mb-1 flex items-center gap-1.5 text-label-md text-on-surface">
            <Target className="size-4 text-primary" aria-hidden="true" />
            Target Job Description
          </label>
          <p className="mb-3 text-body-sm text-on-surface-variant">
            Paste the JD to check ATS alignment.
          </p>
          <Textarea
            id="job-description"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste job requirements, responsibilities, and qualifications here..."
            className="min-h-40 flex-1 resize-none bg-surface"
          />
          <div className="mt-4 flex justify-end">
            <Button type="button" onClick={analyze} disabled={status === "analyzing"}>
              {status === "analyzing" ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Analyzing…
                </>
              ) : (
                <>
                  <Sparkles className="size-4" aria-hidden="true" />
                  Analyze Match
                </>
              )}
            </Button>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="flex flex-col gap-6 xl:col-span-7">
        {status === "idle" ? (
          <EmptyState
            icon={<FileText className="size-5" aria-hidden="true" />}
            title="No analysis yet"
            description="Upload a resume and paste a target job description to see ATS alignment, keyword coverage, and actionable improvements."
          />
        ) : status === "analyzing" ? (
          <AnalysisSkeleton />
        ) : (
          <AnalysisResults analysis={resumeAnalysis} />
        )}
      </section>
    </div>
  );
}

function AnalysisSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-6 rounded-xl border border-outline-variant bg-surface-container-low p-6 md:flex-row">
        <div className="skeleton-shimmer size-40 shrink-0 rounded-full" />
        <div className="w-full flex-1 space-y-3">
          <div className="skeleton-shimmer h-6 w-1/2 rounded" />
          <div className="skeleton-shimmer h-4 w-full rounded" />
          <div className="skeleton-shimmer h-4 w-2/3 rounded" />
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="skeleton-shimmer h-64 rounded-xl" />
        <div className="skeleton-shimmer h-64 rounded-xl" />
      </div>
    </div>
  );
}
