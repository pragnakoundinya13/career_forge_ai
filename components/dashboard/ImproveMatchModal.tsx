"use client";

import { X, Sparkles, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/shared/Chip";

interface ImproveMatchModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  company: string;
  missingSkill?: string;
}

export function ImproveMatchModal({
  open,
  onClose,
  title,
  company,
  missingSkill = "Distributed Caching (Redis)",
}: ImproveMatchModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-xl border border-outline-variant bg-surface-container-high shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4 bg-surface-container">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="size-4" />
            </div>
            <div>
              <h2 className="text-headline-sm font-bold text-on-surface">Improve Match Score</h2>
              <p className="text-body-sm text-on-surface-variant">{title} @ {company}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-1">
            <span className="text-label-sm font-bold text-amber-400 uppercase">Missing Competency Identified</span>
            <p className="text-headline-sm font-bold text-on-surface">{missingSkill}</p>
            <p className="text-body-sm text-on-surface-variant">
              Closing this skill gap will boost your ATS match score by <strong>+16%</strong> for this role!
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-label-md font-bold text-on-surface">Recommended 3-Step Action Plan</h3>
            <div className="space-y-2 text-body-sm text-on-surface-variant">
              <div className="flex items-start gap-2 rounded-lg border border-outline-variant/60 bg-surface p-3">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-on-surface">Step 1: Core Concepts</strong>
                  <p className="text-[12px] text-on-surface-variant">Review Redis Pub/Sub architecture & memory eviction strategies.</p>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-outline-variant/60 bg-surface p-3">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-on-surface">Step 2: Hands-on Integration</strong>
                  <p className="text-[12px] text-on-surface-variant">Add Upstash Redis rate-limiting middleware to your Next.js project.</p>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-outline-variant/60 bg-surface p-3">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-on-surface">Step 3: Resume Bullets</strong>
                  <p className="text-[12px] text-on-surface-variant">Add metric: <em>"Implemented Redis caching reducing DB queries by 60%."</em></p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-outline-variant p-4 flex justify-between items-center bg-surface-container">
          <Button variant="outline" size="sm" render={<Link href="/student/assistant" onClick={onClose} />}>
            Ask AI Coach
            <ArrowRight className="size-3.5" />
          </Button>
          <Button size="sm" onClick={onClose}>
            Close Plan
          </Button>
        </div>
      </div>
    </div>
  );
}
