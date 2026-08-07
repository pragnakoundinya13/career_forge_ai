"use client";

import { useState } from "react";
import { Eye, Filter, Search } from "lucide-react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Input } from "@/components/ui/input";
import { adminStudents } from "@/lib/fixtures/admin";
import type { StudentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusFilters = ["All", "Interviewing", "Active Seeking", "Placed"] as const;

const statusStyles: Record<StudentStatus, string> = {
  Interviewing: "text-primary",
  "Active Seeking": "text-secondary",
  Placed: "text-on-surface-variant",
};

const statusDots: Record<StudentStatus, string> = {
  Interviewing: "bg-primary",
  "Active Seeking": "bg-secondary",
  Placed: "bg-outline",
};

export function StudentRoster() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof statusFilters)[number]>("All");

  const filtered = adminStudents.filter((student) => {
    const matchesQuery =
      query.trim() === "" ||
      student.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      student.email.toLowerCase().includes(query.trim().toLowerCase()) ||
      student.skills.some((s) => s.toLowerCase().includes(query.trim().toLowerCase()));
    const matchesStatus =
      status === "All" ||
      (status === "Placed"
        ? student.status === "Placed"
        : student.status === status);
    return matchesQuery && matchesStatus;
  });

  return (
    <section className="flex flex-col rounded-xl border border-outline-variant bg-surface-container">
      <div className="flex flex-col gap-3 border-b border-outline-variant p-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-headline-md font-semibold text-on-surface">
          Student Roster
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative sm:w-64">
            <Filter
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-on-surface-variant"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name, skill, or status..."
              aria-label="Filter students"
              className="h-9 bg-surface-container-highest pl-9"
            />
          </div>
          <div className="flex gap-1.5" role="group" aria-label="Filter by status">
            {statusFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={status === filter}
                onClick={() => setStatus(filter)}
                className={cn(
                  "rounded-full px-3 py-1 text-label-sm transition-colors",
                  status === filter
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant bg-surface-container-highest text-on-surface-variant hover:border-primary hover:text-primary"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<Search className="size-5" aria-hidden="true" />}
              title="No students match your filters"
              description="Try a different name, skill, or status filter."
            />
          </div>
        ) : (
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Student roster</caption>
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low">
                <th scope="col" className="p-4 font-medium text-on-surface-variant text-label-sm">
                  Student Name
                </th>
                <th scope="col" className="p-4 font-medium text-on-surface-variant text-label-sm">
                  Cohort
                </th>
                <th scope="col" className="p-4 font-medium text-on-surface-variant text-label-sm">
                  Top Skills
                </th>
                <th scope="col" className="p-4 font-medium text-on-surface-variant text-label-sm">
                  Status
                </th>
                <th scope="col" className="p-4 text-right font-medium text-on-surface-variant text-label-sm">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filtered.map((student) => (
                <tr key={student.email} className="transition-colors hover:bg-surface-container-highest">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex size-8 items-center justify-center rounded border border-outline-variant bg-surface-container-highest text-label-sm text-on-surface">
                        {student.initials}
                      </div>
                      <div>
                        <div className="text-body-md font-medium text-on-surface">
                          {student.name}
                        </div>
                        <div className="text-body-sm text-on-surface-variant">
                          {student.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-body-sm text-on-surface">{student.cohort}</td>
                  <td className="p-4">
                    <div className="flex max-w-xs flex-wrap gap-1">
                      {student.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-outline-variant bg-surface-bright px-2 py-0.5 text-label-sm text-on-surface"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={cn("inline-flex items-center gap-1.5 text-label-sm", statusStyles[student.status])}>
                      <span className={cn("size-1.5 rounded-full", statusDots[student.status])} />
                      {student.status}
                      {student.statusCompany ? ` (${student.statusCompany})` : ""}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      aria-label={`View profile of ${student.name}`}
                      className="rounded p-1 text-on-surface-variant transition-colors hover:text-primary"
                    >
                      <Eye className="size-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-outline-variant p-4 text-body-sm text-on-surface-variant">
        <span>
          Showing {filtered.length === 0 ? 0 : 1} to {filtered.length} of{" "}
          {adminStudents.length} entries
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="Previous page"
            disabled
            className="rounded p-1 opacity-50 disabled:pointer-events-none"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next page"
            className="rounded p-1 transition-colors hover:bg-surface-container-high hover:text-primary"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
