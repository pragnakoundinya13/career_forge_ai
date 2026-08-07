"use client";

import { X, History, Building2, Calendar, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ApplicationsBreakdownModalProps {
  open: boolean;
  onClose: () => void;
  activeCount: number;
}

export function ApplicationsBreakdownModal({
  open,
  onClose,
  activeCount,
}: ApplicationsBreakdownModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col rounded-xl border border-outline-variant bg-surface-container-high shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4 bg-surface-container">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <History className="size-4" />
            </div>
            <div>
              <h2 className="text-headline-sm font-bold text-on-surface">Active Applications Overview</h2>
              <p className="text-body-sm text-on-surface-variant">Live placement drive pipeline breakdown</p>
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
          {/* Status Metric Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-outline-variant bg-surface p-3 text-center">
              <span className="text-[11px] text-on-surface-variant uppercase font-bold">Total Active</span>
              <p className="mt-1 text-headline-md font-bold text-on-surface">{activeCount}</p>
            </div>
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center">
              <span className="text-[11px] text-amber-400 uppercase font-bold">In Review</span>
              <p className="mt-1 text-headline-md font-bold text-amber-400">5</p>
            </div>
            <div className="rounded-lg border border-purple-500/30 bg-purple-500/10 p-3 text-center">
              <span className="text-[11px] text-purple-400 uppercase font-bold">Interviewing</span>
              <p className="mt-1 text-headline-md font-bold text-purple-400">2</p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
              <span className="text-[11px] text-emerald-400 uppercase font-bold">Offered</span>
              <p className="mt-1 text-headline-md font-bold text-emerald-400">1</p>
            </div>
          </div>

          {/* Upcoming Interview Round */}
          <div className="space-y-3">
            <h3 className="text-label-md font-bold text-on-surface">Upcoming Scheduled Rounds</h3>
            <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="size-4 text-purple-400" />
                  <span className="text-label-md font-bold text-on-surface">Palantir Technologies</span>
                </div>
                <span className="text-[11px] font-bold text-purple-400 bg-purple-500/20 px-2 py-0.5 rounded">
                  Round 2: System Design
                </span>
              </div>
              <p className="text-body-sm text-on-surface-variant">
                Scheduled: <strong>Tomorrow at 10:00 AM PST</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-outline-variant p-4 flex justify-between items-center bg-surface-container">
          <Button variant="outline" size="sm" render={<Link href="/student/applications" onClick={onClose} />}>
            Full Applications Tracker
            <ArrowRight className="size-3.5" />
          </Button>
          <Button size="sm" onClick={onClose}>
            Close Window
          </Button>
        </div>
      </div>
    </div>
  );
}
