"use client";

import { X, Sparkles, FileText, Code2, MessageSquare, Brain, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ReadinessReportModalProps {
  open: boolean;
  onClose: () => void;
  overallScore: number;
}

export function ReadinessReportModal({
  open,
  onClose,
  overallScore,
}: ReadinessReportModalProps) {
  if (!open) return null;

  const breakdownMetrics = [
    { title: "Resume ATS Score", score: 92, icon: FileText, color: "text-emerald-400 font-bold", bar: "bg-emerald-400" },
    { title: "Technical Skills Matrix", score: 88, icon: Code2, color: "text-emerald-400 font-bold", bar: "bg-emerald-400" },
    { title: "Project Impact Score", score: 90, icon: Sparkles, color: "text-emerald-400 font-bold", bar: "bg-emerald-400" },
    { title: "System Design & Aptitude", score: 85, icon: Brain, color: "text-primary font-bold", bar: "bg-primary" },
    { title: "Interview Readiness", score: 82, icon: MessageSquare, color: "text-primary font-bold", bar: "bg-primary" },
    { title: "Communication Index", score: 88, icon: CheckCircle2, color: "text-emerald-400 font-bold", bar: "bg-emerald-400" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-xl border border-outline-variant bg-surface-container-high shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4 bg-surface-container">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="size-4" />
            </div>
            <div>
              <h2 className="text-headline-sm font-bold text-on-surface">Detailed Placement Readiness Report</h2>
              <p className="text-body-sm text-on-surface-variant">Comprehensive competency evaluation breakdown</p>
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
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Overall Gauge Banner */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/10 p-5 text-on-surface">
            <div>
              <span className="text-label-sm font-bold text-primary uppercase">Overall Candidate Rating</span>
              <h3 className="text-headline-lg font-extrabold text-primary">{overallScore}% Match Rate</h3>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Strong fit for Full-Stack & SDE-1 Placement Drives. You rank in the <strong>Top 5% of candidate profiles</strong>.
              </p>
            </div>
            <div className="flex size-20 shrink-0 items-center justify-center rounded-full border-4 border-primary bg-surface-container text-headline-md font-bold text-primary">
              {overallScore}%
            </div>
          </div>

          {/* Breakdown Grid */}
          <div className="space-y-4">
            <h3 className="text-label-md font-bold text-on-surface">Category Competency Breakdown</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {breakdownMetrics.map((item, i) => {
                const IconComponent = item.icon;
                return (
                  <div key={i} className="rounded-lg border border-outline-variant/60 bg-surface p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-label-sm font-semibold text-on-surface">
                        <IconComponent className="size-4 text-primary" />
                        {item.title}
                      </span>
                      <span className={item.color}>{item.score}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-variant">
                      <div className={`h-full ${item.bar}`} style={{ width: `${item.score}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actionable Recommendations */}
          <div className="rounded-xl border border-outline-variant/60 bg-surface-container p-4 space-y-2">
            <h4 className="text-label-md font-bold text-on-surface">Actionable Upskilling Steps:</h4>
            <ul className="space-y-1.5 text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>Practice 2 System Design rate-limiting scenarios to increase System Design score to 90%+.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>Add Docker Compose configuration to your top project description to close the DevOps gap.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-outline-variant p-4 flex justify-between items-center bg-surface-container">
          <Button variant="outline" size="sm" render={<Link href="/student/assistant" onClick={onClose} />}>
            Ask AI Assistant
            <ArrowRight className="size-3.5" />
          </Button>
          <Button size="sm" onClick={onClose}>
            Close Report
          </Button>
        </div>
      </div>
    </div>
  );
}
