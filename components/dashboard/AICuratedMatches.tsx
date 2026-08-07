"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Zap, Check, ArrowRight, BookOpen } from "lucide-react";
import { Chip } from "@/components/shared/Chip";
import { SaveButton } from "@/components/dashboard/SaveButton";
import { Button } from "@/components/ui/button";
import { ImproveMatchModal } from "@/components/dashboard/ImproveMatchModal";
import { SuccessAlert } from "@/components/shared/SuccessAlert";

export interface AIMatchItem {
  id: string;
  companyInitial: string;
  title: string;
  company: string;
  location: string;
  matchScore: number;
  skills: string[];
  missing?: string;
}

const defaultMatches: AIMatchItem[] = [
  {
    id: "m1",
    companyInitial: "P",
    title: "Senior Frontend Engineer",
    company: "Palantir",
    location: "Remote, US",
    matchScore: 94,
    skills: ["React 19", "TypeScript", "Next.js"],
    missing: "GraphQL & Relay",
  },
  {
    id: "m2",
    companyInitial: "N",
    title: "Full Stack Developer",
    company: "Netflix",
    location: "Los Gatos, CA",
    matchScore: 88,
    skills: ["Node.js", "PostgreSQL", "AWS"],
    missing: "Distributed Caching (Redis)",
  },
];

export function AICuratedMatches() {
  const [matches, setMatches] = useState<AIMatchItem[]>(defaultMatches);
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<AIMatchItem | null>(null);
  const [improveModalOpen, setImproveModalOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  async function handleApply(match: AIMatchItem) {
    if (appliedIds.includes(match.id)) return;

    setAppliedIds((prev) => [...prev, match.id]);
    setNotification(`Application submitted for ${match.title} at ${match.company}! Active applications updated.`);
    setTimeout(() => setNotification(null), 3500);

    try {
      await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: match.id,
          coverLetter: `Application for ${match.title} at ${match.company}`,
        }),
      });
    } catch {
      // Non-blocking fallback
    }
  }

  function handleImprove(match: AIMatchItem) {
    setSelectedMatch(match);
    setImproveModalOpen(true);
  }

  return (
    <section className="flex flex-col rounded-xl border border-outline-variant bg-surface-container">
      {notification && (
        <div className="p-4 border-b border-outline-variant">
          <SuccessAlert title="Match Applied" description={notification} />
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-outline-variant p-4">
        <h2 className="flex items-center gap-2 text-label-md font-bold text-on-surface">
          <Sparkles className="size-4 text-primary" aria-hidden="true" />
          AI Curated Matches
        </h2>
        <Link
          href="/student/jobs"
          className="text-label-sm text-primary hover:underline font-semibold"
        >
          View All Drives
        </Link>
      </div>

      {/* Matches List */}
      <div className="flex flex-col">
        {matches.map((match) => {
          const isApplied = appliedIds.includes(match.id);
          return (
            <div
              key={match.id}
              className="flex items-start gap-4 border-b border-surface-variant p-4 transition-colors last:border-b-0 hover:bg-surface-container-high"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-outline-variant bg-surface-bright text-headline-md font-bold text-primary">
                {match.companyInitial}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-1">
                  <div>
                    <h3 className="text-label-md font-bold text-on-surface">{match.title}</h3>
                    <p className="text-body-sm text-on-surface-variant">
                      {match.company} • {match.location}
                    </p>
                  </div>
                  <Chip variant="primary">
                    <Zap className="size-3" aria-hidden="true" />
                    {match.matchScore}% Match
                  </Chip>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5 items-center">
                  {match.skills.map((skill) => (
                    <Chip key={skill} variant="outline">
                      {skill}
                    </Chip>
                  ))}
                  {match.missing ? (
                    <button
                      onClick={() => handleImprove(match)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 bg-rose-500/10 px-2.5 py-0.5 rounded border border-rose-500/20 hover:bg-rose-500/20 transition-colors"
                      title="Click to view upskilling recommendations"
                    >
                      Missing: {match.missing} (+Improve)
                    </button>
                  ) : null}
                </div>

                {/* Match Card Actions */}
                <div className="mt-3 flex items-center gap-2 pt-2 border-t border-outline-variant/40">
                  <Button
                    size="sm"
                    disabled={isApplied}
                    onClick={() => handleApply(match)}
                    className="h-8 text-xs font-semibold"
                  >
                    {isApplied ? (
                      <>
                        <Check className="size-3.5" />
                        Applied
                      </>
                    ) : (
                      <>
                        <Sparkles className="size-3.5" />
                        Apply Now
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleImprove(match)}
                    className="h-8 text-xs font-semibold"
                  >
                    <BookOpen className="size-3.5 text-primary" />
                    Improve Match
                  </Button>
                </div>
              </div>

              <SaveButton label={match.title} />
            </div>
          );
        })}
      </div>

      {/* Improve Match Skill Modal */}
      {selectedMatch && (
        <ImproveMatchModal
          open={improveModalOpen}
          onClose={() => setImproveModalOpen(false)}
          title={selectedMatch.title}
          company={selectedMatch.company}
          missingSkill={selectedMatch.missing}
        />
      )}
    </section>
  );
}
