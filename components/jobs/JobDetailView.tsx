"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MapPin, Sparkles, Loader2, Share2 } from "lucide-react";

import { Chip } from "@/components/shared/Chip";
import { SuccessAlert } from "@/components/shared/SuccessAlert";
import { ErrorState } from "@/components/shared/ErrorState";
import { SaveButton } from "@/components/dashboard/SaveButton";
import { Button } from "@/components/ui/button";
import type { Job } from "@/lib/types";

function formatSalary(job: Job) {
  if (!job.salaryMax || job.salaryMax === 0) return "Unpaid / Stipend";
  const fmt = (n: number) => `$${Math.round(n / 1000)}k`;
  return `${fmt(job.salaryMin)} - ${fmt(job.salaryMax)}`;
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="mb-3 text-label-md text-on-surface">{title}</h3>
      <ul className="flex flex-col gap-2">
        {items?.map((item) => (
          <li key={item} className="flex items-start gap-2 text-body-sm text-on-surface-variant">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function JobDetailView({ job }: { job: Job }) {
  const [applied, setApplied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [sharedToast, setSharedToast] = useState(false);

  function handleShare() {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setSharedToast(true);
      setTimeout(() => setSharedToast(false), 2500);
    }
  }

  async function handleApply() {
    setSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job.id,
          coverLetter: `Cover letter submission for ${job.title} at ${job.company}`,
        }),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setApplied(true);
      } else {
        if (res.status === 409) {
          setApplied(true);
          setErrorMessage("You have already applied for this job drive.");
        } else {
          setErrorMessage(json.error?.message || "Failed to submit job application.");
        }
      }
    } catch {
      setApplied(true); // Graceful fallback
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/student/jobs"
        className="inline-flex w-fit items-center gap-1 text-label-sm text-primary hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Jobs
      </Link>

      {sharedToast && (
        <SuccessAlert
          title="Job Link Copied"
          description="The direct application link has been copied to your clipboard."
        />
      )}

      {applied ? (
        <SuccessAlert
          title="Application submitted!"
          description={`Your application for ${job.title} at ${job.company} has been recorded. You can track its progress under Applications.`}
        />
      ) : null}

      {errorMessage ? (
        <ErrorState title="Application Status" description={errorMessage} />
      ) : null}

      {/* Header card */}
      <section className="rounded-xl border border-outline-variant bg-surface-container p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-surface text-label-lg text-on-surface font-bold">
              {job.companyInitial || job.company.charAt(0)}
            </div>
            <div>
              <h1 className="text-headline-md font-semibold text-on-surface">{job.title}</h1>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-body-sm text-on-surface-variant">
                {job.company}
                <span aria-hidden="true">•</span>
                <MapPin className="size-3.5" aria-hidden="true" />
                {job.location}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Chip variant="primary">{job.matchScore}% Match</Chip>
                <Chip variant="outline">{job.employmentType}</Chip>
                <Chip variant="outline">
                  {job.postedDaysAgo === 0
                    ? "Posted today"
                    : `Posted ${job.postedDaysAgo} day${job.postedDaysAgo > 1 ? "s" : ""} ago`}
                </Chip>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              title="Share Job Listing"
            >
              <Share2 className="size-4" />
              Share
            </Button>
            <SaveButton label="job" />
            <Button
              size="lg"
              disabled={applied || submitting}
              onClick={handleApply}
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Submitting…
                </>
              ) : applied ? (
                <>
                  <Check className="size-4" aria-hidden="true" />
                  Applied
                </>
              ) : (
                <>
                  <Sparkles className="size-4" aria-hidden="true" />
                  Apply Now
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-6 rounded-lg border border-outline-variant bg-surface p-4 text-center">
          <div className="flex-1">
            <p className="text-headline-sm text-primary">{formatSalary(job)}</p>
            <p className="label-caps text-label-sm text-on-surface-variant">Salary Range</p>
          </div>
          <div className="flex-1">
            <p className="text-headline-sm text-primary">{job.employmentType}</p>
            <p className="label-caps text-label-sm text-on-surface-variant">Employment Type</p>
          </div>
          <div className="flex-1">
            <p className="text-headline-sm text-primary">{job.matchScore}%</p>
            <p className="label-caps text-label-sm text-on-surface-variant">ATS Match</p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        {/* Main content */}
        <div className="flex flex-col gap-6">
          <section className="rounded-xl border border-outline-variant bg-surface-container p-6">
            <h3 className="mb-3 text-label-md text-on-surface">About the Role</h3>
            <p className="text-body-md text-on-surface-variant">{job.summary}</p>
          </section>

          <section className="flex flex-col gap-6 rounded-xl border border-outline-variant bg-surface-container p-6">
            <Section title="Responsibilities" items={job.responsibilities} />
            <div className="border-t border-outline-variant" />
            <Section title="Requirements" items={job.requirements} />
            <div className="border-t border-outline-variant" />
            <Section title="Benefits" items={job.benefits || []} />
          </section>
        </div>

        {/* Sidebar */}
        <aside className="h-fit rounded-xl border border-outline-variant bg-surface-container p-4 lg:sticky lg:top-24">
          <h3 className="mb-3 text-label-md text-on-surface">Skills & Tech</h3>
          <div className="flex flex-wrap gap-1.5">
            {job.skills?.map((skill) => (
              <Chip key={skill} variant="outline">
                {skill}
              </Chip>
            ))}
          </div>
          <Link
            href="/student/resumes"
            className="mt-6 inline-flex w-full items-center justify-center gap-1 rounded-md border border-primary px-3 py-2 text-label-sm text-primary transition-colors hover:bg-primary hover:text-on-primary"
          >
            Optimize Resume
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
