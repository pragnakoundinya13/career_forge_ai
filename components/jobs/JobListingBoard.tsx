"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Search, Zap, Loader2, RefreshCw, Sparkles, Code2, Plus } from "lucide-react";

import { Chip } from "@/components/shared/Chip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Job } from "@/lib/types";
import { cn } from "@/lib/utils";
import { jobs as fallbackJobs } from "@/lib/fixtures/jobs";
import { AddJobModal } from "@/components/jobs/AddJobModal";
import { SuccessAlert } from "@/components/shared/SuccessAlert";

const locations = ["All Locations", "Remote", "San Francisco", "New York", "Austin", "Seattle"];
const salaryBuckets = [
  { label: "Any salary", min: 0 },
  { label: "$120k - $150k", min: 120000 },
  { label: "$150k - $180k", min: 150000 },
  { label: "$180k+", min: 180000 },
];
const jobTypes = ["Full-time", "Contract", "Internship"] as const;

function formatSalary(job: Job) {
  if (!job.salaryMax || job.salaryMax === 0) return "Unpaid / Stipend";
  const fmt = (n: number) => `$${Math.round(n / 1000)}k`;
  return `${fmt(job.salaryMin)} - ${fmt(job.salaryMax)}`;
}

export function JobListingBoard() {
  const [jobList, setJobList] = useState<Job[]>(fallbackJobs);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState(locations[0]);
  const [salary, setSalary] = useState(0);
  const [types, setTypes] = useState<string[]>([...jobTypes]);

  async function fetchJobs() {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (query) params.set("query", query);
      if (location && location !== "All Locations") params.set("location", location);
      if (salary > 0) params.set("salaryMin", salary.toString());

      const res = await fetch(`/api/jobs?${params.toString()}`);
      const json = await res.json();

      if (json.success && Array.isArray(json.data)) {
        setJobList(json.data);
      } else {
        setJobList(fallbackJobs);
      }
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
      setJobList(fallbackJobs);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(fetchJobs, 300);
    return () => clearTimeout(timer);
  }, [query, location, salary]);

  function handleResetFilters() {
    setQuery("");
    setLocation(locations[0]);
    setSalary(0);
    setJobList(fallbackJobs);
  }

  function handleJobAdded(newJob: Job) {
    setJobList((prev) => [newJob, ...prev]);
    setNotification(`New Job Drive '${newJob.title}' at ${newJob.company} created successfully!`);
    setTimeout(() => setNotification(null), 3500);
  }

  const filtered = jobList.filter((job) => {
    const matchesType = types.includes(job.employmentType);
    return matchesType;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-headline-md text-on-surface">Placement Drives & Jobs</h1>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Explore top-tier technical roles matched against your skill matrix.
          </p>
        </div>
        <Button size="sm" onClick={() => setAddModalOpen(true)}>
          <Plus className="size-4" />
          Add New Job
        </Button>
      </div>

      {notification && (
        <SuccessAlert title="Job Posted" description={notification} />
      )}

      {/* Filters Bar */}
      <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container-low p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles, companies, or technologies (e.g. Next.js, Stripe)..."
            className="h-10 bg-surface pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="h-10 rounded-md border border-input bg-surface px-3 text-body-sm text-on-surface outline-none"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          <select
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
            className="h-10 rounded-md border border-input bg-surface px-3 text-body-sm text-on-surface outline-none"
          >
            {salaryBuckets.map((bucket) => (
              <option key={bucket.label} value={bucket.min}>
                {bucket.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-outline-variant bg-surface-container-low p-12 text-center">
          <Loader2 className="size-8 animate-spin text-primary" />
          <p className="mt-2 text-body-sm text-on-surface-variant">
            Loading placement drives from server...
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-12 text-center space-y-4">
          <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Briefcase className="size-6" />
          </div>
          <div>
            <h3 className="text-label-lg font-bold text-on-surface">No jobs available currently for these criteria</h3>
            <p className="mt-1 text-body-sm text-on-surface-variant max-w-md">
              Try modifying your search query, loading sample jobs, or posting a new job drive.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <Button size="sm" variant="outline" onClick={handleResetFilters}>
              <RefreshCw className="size-3.5" />
              Refresh Jobs
            </Button>
            <Button size="sm" variant="outline" onClick={() => setJobList(fallbackJobs)}>
              <Sparkles className="size-3.5" />
              Add Sample Jobs
            </Button>
            <Button size="sm" onClick={() => setAddModalOpen(true)}>
              <Plus className="size-3.5" />
              Add New Job
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job) => (
            <div
              key={job.id}
              className="flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-low p-5 transition-colors hover:border-primary/50"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-outline-variant bg-surface-container font-bold text-primary">
                    {job.companyInitial || job.company.charAt(0)}
                  </div>
                  <Chip variant="primary">
                    <Zap className="size-3" />
                    {job.matchScore}% Match
                  </Chip>
                </div>

                <h3 className="mt-3 text-label-lg font-bold text-on-surface">{job.title}</h3>
                <p className="text-body-sm text-on-surface-variant">
                  {job.company} • {job.location}
                </p>
                <p className="mt-1 text-label-sm font-semibold text-primary">
                  {formatSalary(job)}
                </p>

                <p className="mt-3 line-clamp-2 text-body-sm text-on-surface-variant">
                  {job.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.skills?.slice(0, 4).map((skill) => (
                    <Chip key={skill} variant="outline">
                      {skill}
                    </Chip>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-outline-variant/50 pt-4">
                <Link href={`/student/jobs/${job.id}`}>
                  <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-surface-container px-4 py-2 text-label-sm font-semibold text-on-surface transition-colors hover:bg-primary hover:text-on-primary">
                    View Details & Apply
                    <ArrowRight className="size-4" />
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <AddJobModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onJobAdded={handleJobAdded}
      />
    </div>
  );
}
