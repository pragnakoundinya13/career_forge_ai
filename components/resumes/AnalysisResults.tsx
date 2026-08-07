"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  SearchCheck,
  Sparkles,
} from "lucide-react";

import { Chip } from "@/components/shared/Chip";
import { CircularGauge } from "@/components/shared/CircularGauge";
import { SampleDataBadge } from "@/components/shared/SampleDataBadge";
import { Button } from "@/components/ui/button";
import type { ResumeAnalysis } from "@/lib/types";

export function AnalysisResults({ analysis }: { analysis: ResumeAnalysis }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Score card */}
      <section className="relative flex flex-col items-center gap-6 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low p-6 md:flex-row">
        <div className="pointer-events-none absolute top-0 right-0 size-64 translate-x-1/4 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        <CircularGauge value={analysis.score} size={160} label="/ 100" />
        <div className="w-full flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-headline-md text-on-surface">ATS Compatibility</h3>
            <Chip variant="tertiary">{analysis.verdict}</Chip>
          </div>
          <p className="mt-2 text-body-sm text-on-surface-variant">
            {analysis.summary}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {analysis.checks.map((check) => (
              <div
                key={check.label}
                className="flex items-center justify-between rounded border border-outline-variant bg-surface p-2"
              >
                <span className="text-label-sm text-on-surface-variant">{check.label}</span>
                {check.status === "pass" ? (
                  <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="size-4 text-tertiary-container" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Keywords */}
        <section className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-low p-6">
          <h4 className="mb-4 flex items-center gap-2 text-label-md text-on-surface">
            <SearchCheck className="size-4 text-primary" aria-hidden="true" />
            Keyword Analysis
          </h4>
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
            <div>
              <p className="label-caps mb-2 text-label-sm text-on-surface-variant">
                Found in Resume
              </p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.foundKeywords.map((keyword) => (
                  <Chip key={keyword} variant="primary">
                    {keyword}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <p className="label-caps mb-2 flex items-center gap-1 text-label-sm text-on-surface-variant">
                Missing (High Priority)
                <AlertTriangle className="size-3 text-destructive" aria-hidden="true" />
              </p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.missingKeywords.map((keyword) => (
                  <Chip key={keyword} variant="outline" className="opacity-60">
                    {keyword}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Insights */}
        <section className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-low p-6">
          <h4 className="mb-4 flex items-center gap-2 text-label-md text-on-surface">
            <Lightbulb className="size-4 text-tertiary-container" aria-hidden="true" />
            Actionable Insights
          </h4>
          <ul className="flex flex-1 flex-col gap-2 overflow-y-auto pr-1">
            {analysis.insights.map((insight) => (
              <li
                key={insight.title}
                className="flex items-start gap-2 rounded border border-outline-variant bg-surface p-2"
              >
                <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-label-sm text-on-surface">{insight.title}</p>
                  <p className="text-body-sm text-on-surface-variant">{insight.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Optimize CTA */}
      <section className="flex flex-col items-center justify-between gap-4 rounded-xl border border-outline-variant bg-gradient-to-r from-surface-container-low to-surface p-4 md:flex-row">
        <div className="flex items-center gap-2">
          <SampleDataBadge />
          <div>
            <h4 className="text-label-md text-on-surface">
              Let AI optimize this for you
            </h4>
            <p className="text-body-sm text-on-surface-variant">
              Automatically rewrite bullet points and inject missing keywords.
            </p>
          </div>
        </div>
        <Button className="w-full whitespace-nowrap md:w-auto">
          <Sparkles className="size-4" aria-hidden="true" />
          Optimize with AI
        </Button>
      </section>
    </div>
  );
}
