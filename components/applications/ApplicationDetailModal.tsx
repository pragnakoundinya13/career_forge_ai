"use client";

import { X, Building2, Calendar, MapPin, Sparkles, Download, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/shared/Chip";

export interface ApplicationDetailData {
  id: string;
  company: string;
  role: string;
  location: string;
  appliedDate?: string;
  status: string;
  salary?: string;
  matchScore?: number;
  nextStep?: string;
}

interface ApplicationDetailModalProps {
  open: boolean;
  onClose: () => void;
  app: ApplicationDetailData | null;
  onDownloadSummary: (app: ApplicationDetailData) => void;
}

export function ApplicationDetailModal({
  open,
  onClose,
  app,
  onDownloadSummary,
}: ApplicationDetailModalProps) {
  if (!open || !app) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col rounded-xl border border-outline-variant bg-surface-container-high shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
              <Building2 className="size-5" />
            </div>
            <div>
              <h2 className="text-label-lg font-bold text-on-surface">{app.role}</h2>
              <p className="text-body-sm text-on-surface-variant">{app.company}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="grid grid-cols-2 gap-3 rounded-lg border border-outline-variant/60 bg-surface p-4">
            <div>
              <span className="text-label-sm text-on-surface-variant font-medium">Status Stage</span>
              <p className="mt-1 text-label-md font-bold text-primary">{app.status}</p>
            </div>
            <div>
              <span className="text-label-sm text-on-surface-variant font-medium">ATS Match Score</span>
              <p className="mt-1 text-label-md font-bold text-emerald-400">{app.matchScore || 90}%</p>
            </div>
            <div>
              <span className="text-label-sm text-on-surface-variant font-medium">Location</span>
              <p className="mt-1 text-label-md font-medium text-on-surface">{app.location}</p>
            </div>
            <div>
              <span className="text-label-sm text-on-surface-variant font-medium">Salary Range</span>
              <p className="mt-1 text-label-md font-medium text-on-surface">{app.salary || "$150,000"}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-label-md font-semibold text-on-surface">Application Timeline</h3>
            <div className="space-y-2 border-l-2 border-primary/30 pl-4 py-1">
              <div className="relative">
                <div className="absolute -left-[21px] top-1 size-2.5 rounded-full bg-primary" />
                <p className="text-label-sm font-semibold text-on-surface">Application Submitted</p>
                <p className="text-body-sm text-on-surface-variant">{app.appliedDate || "Aug 01, 2026"}</p>
              </div>
              <div className="relative pt-2">
                <div className="absolute -left-[21px] top-3 size-2.5 rounded-full bg-purple-400" />
                <p className="text-label-sm font-semibold text-on-surface">Screening & Evaluation</p>
                <p className="text-body-sm text-on-surface-variant">Profile reviewed by automated ATS system</p>
              </div>
            </div>
          </div>

          {app.nextStep && (
            <div className="rounded-lg border border-primary/30 bg-primary/10 p-3.5 text-body-sm text-primary flex items-start gap-2">
              <Sparkles className="size-4 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold">Next Scheduled Action:</strong>
                <span>{app.nextStep}</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="border-t border-outline-variant p-4 flex justify-between items-center bg-surface-container">
          <Button variant="outline" size="sm" onClick={() => onDownloadSummary(app)}>
            <Download className="size-4" />
            Download Summary
          </Button>
          <Button size="sm" onClick={onClose}>
            Close Window
          </Button>
        </div>
      </div>
    </div>
  );
}
