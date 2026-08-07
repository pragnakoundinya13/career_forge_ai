import type { Metadata } from "next";
import { Briefcase, CalendarDays, FileText, Plus, Users } from "lucide-react";

import { StudentRoster } from "@/components/admin/StudentRoster";
import { SampleDataBadge } from "@/components/shared/SampleDataBadge";
import { StatCard } from "@/components/shared/StatCard";
import { Button } from "@/components/ui/button";
import { adminStats } from "@/lib/fixtures/admin";

export const metadata: Metadata = {
  title: "Admin Overview",
};

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">
            Admin Overview
          </h1>
          <p className="mt-1 text-body-md text-on-surface-variant">
            Real-time metrics and student management.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SampleDataBadge />
          <Button variant="outline">
            <Plus className="size-4" aria-hidden="true" />
            Add New Job
          </Button>
          <Button>
            <FileText className="size-4" aria-hidden="true" />
            Generate Placement Report
          </Button>
        </div>
      </div>

      <section
        aria-label="Key statistics"
        className="grid gap-4 md:grid-cols-3"
      >
        <StatCard
          label="Students in Roster"
          value={adminStats.rosterTotal}
          icon={<Users className="size-12 text-primary" aria-hidden="true" />}
          meta="Across all active cohorts"
        />
        <StatCard
          label="Active Job Postings"
          value={adminStats.activeJobPostings}
          icon={<Briefcase className="size-12 text-secondary" aria-hidden="true" />}
          meta={adminStats.activePostingsNote}
        />
        <StatCard
          label="Upcoming Company Visits"
          value={adminStats.upcomingVisits}
          icon={<CalendarDays className="size-12 text-tertiary" aria-hidden="true" />}
          meta={adminStats.upcomingVisitsNote}
        />
      </section>

      <StudentRoster />
    </div>
  );
}
