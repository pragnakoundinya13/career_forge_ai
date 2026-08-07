"use client";

import { useState, useMemo } from "react";
import {
  ClipboardList,
  Search,
  Filter,
  Building2,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Sparkles,
  Loader2,
  Trash2,
  Eye,
  Download,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Chip } from "@/components/shared/Chip";
import { SuccessAlert } from "@/components/shared/SuccessAlert";
import { cn } from "@/lib/utils";
import { ApplicationDetailModal, ApplicationDetailData } from "./ApplicationDetailModal";
import { usePlacementContext, ApplicationData } from "@/lib/context/PlacementContext";

export function ApplicationTracker() {
  const { applications, notification } = usePlacementContext();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const [selectedApp, setSelectedApp] = useState<ApplicationDetailData | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  // Download Summary Text File
  function handleDownloadSummary(app: ApplicationDetailData) {
    const summaryText =
      `CareerForge AI Placement Platform - Application Record\n` +
      `-----------------------------------------------------\n` +
      `Role: ${app.role}\n` +
      `Company: ${app.company}\n` +
      `Location: ${app.location}\n` +
      `Applied Date: ${app.appliedDate || "Aug 01, 2026"}\n` +
      `Status Stage: ${app.status}\n` +
      `Salary: ${app.salary || "$150,000"}\n` +
      `ATS Match Score: ${app.matchScore || 90}%\n` +
      `Next Action: ${app.nextStep || "Pending HR review"}\n`;

    const blob = new Blob([summaryText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `application-${app.company.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        app.company.toLowerCase().includes(q) ||
        app.roleTitle.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: applications.length,
      interviewing: applications.filter((a) => a.status === "Interviewing").length,
      accepted: applications.filter((a) => a.status === "Offer Accepted").length,
      underReview: applications.filter((a) => a.status === "In Review").length,
    };
  }, [applications]);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ClipboardList className="size-5" />
            </div>
            <h1 className="text-headline-md text-on-surface">Application Tracker</h1>
          </div>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Track, update, and manage your placement applications and active interview stages.
          </p>
        </div>
      </div>

      {notification && (
        <SuccessAlert title="Tracker Notification" description={notification} />
      )}

      {/* Metrics Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Applications", count: stats.total, color: "text-on-surface" },
          { label: "Under Review", count: stats.underReview, color: "text-amber-400" },
          { label: "Interviewing", count: stats.interviewing, color: "text-purple-400" },
          { label: "Offers Accepted", count: stats.accepted, color: "text-emerald-400" },
        ].map((stat, i) => (
          <div key={i} className="rounded-xl border border-outline-variant bg-surface-container-low p-4">
            <span className="text-label-sm text-on-surface-variant font-medium">{stat.label}</span>
            <div className={cn("mt-2 text-headline-lg font-bold", stat.color)}>
              {stat.count}
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-outline-variant bg-surface-container-low p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by company or role..."
            className="h-10 bg-surface pl-9"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <Filter className="size-4 text-on-surface-variant shrink-0" />
          {["All", "Applied", "Under Review", "Interview Scheduled", "Selected", "Offer Sent", "Accepted"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-label-sm font-medium transition-colors whitespace-nowrap",
                statusFilter === status
                  ? "bg-primary text-on-primary"
                  : "border border-outline-variant bg-surface-container text-on-surface-variant hover:text-on-surface"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Application List */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-12 text-center">
            <ClipboardList className="size-10 text-on-surface-variant/50" />
            <h3 className="mt-3 text-label-lg font-semibold text-on-surface">No applications found</h3>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Apply to placement drives under Jobs to view applications here.
            </p>
          </div>
        ) : (
          filtered.map((app) => {
            const isAccepted = app.status === "Offer Accepted";

            return (
              <div
                key={app.id}
                className={cn(
                  "flex flex-col gap-4 rounded-xl border p-5 transition-all",
                  isAccepted
                    ? "border-emerald-500/40 bg-emerald-500/5 shadow-sm"
                    : "border-outline-variant bg-surface-container-low hover:border-primary/40"
                )}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-surface-container text-primary font-bold">
                      {app.companyInitial}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-label-lg font-bold text-on-surface">{app.roleTitle}</h3>
                        <span className="text-body-sm font-medium text-on-surface-variant">@ {app.company}</span>
                      </div>
                      <p className="mt-0.5 text-body-sm text-on-surface-variant">
                        Applied: {app.appliedDate} • Match Score: {app.matchScore}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {isAccepted ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-label-sm font-extrabold text-emerald-400">
                        <CheckCircle2 className="size-4" />
                        Offer Accepted
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-label-sm font-bold text-amber-400">
                        <Clock className="size-4" />
                        {app.status}
                      </span>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedApp({
                          id: app.id,
                          company: app.company,
                          role: app.roleTitle,
                          location: "Remote / On-site",
                          appliedDate: app.appliedDate,
                          status: app.status as any,
                          salary: "$145,000",
                          matchScore: app.matchScore,
                          nextStep: isAccepted ? "Onboarding checklist in progress" : "Awaiting interviewer feedback",
                        });
                        setDetailModalOpen(true);
                      }}
                    >
                      <Eye className="size-3.5" />
                      Details
                    </Button>
                  </div>
                </div>

                {/* Timeline progression */}
                <div className="flex items-center justify-between border-t border-outline-variant/40 pt-3 text-[11px] font-bold text-on-surface-variant">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-emerald-400">✓ Applied</span>
                    <span>→</span>
                    <span className="text-emerald-400">✓ Shortlisted</span>
                    <span>→</span>
                    <span className="text-emerald-400">✓ Interviewed</span>
                    <span>→</span>
                    <span className={isAccepted ? "text-emerald-400" : "text-amber-400"}>
                      {isAccepted ? "✓ Offer Accepted" : "○ Offer Pending"}
                    </span>
                  </div>
                  {isAccepted && (
                    <span className="text-emerald-400 font-extrabold">Joining: Sept 01, 2026</span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <ApplicationDetailModal
        open={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        app={selectedApp}
        onDownloadSummary={handleDownloadSummary}
      />
    </div>
  );
}
