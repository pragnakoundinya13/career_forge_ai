"use client";

import { useState } from "react";
import { X, Plus, Building2, Briefcase, DollarSign, MapPin, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Job } from "@/lib/types";

interface AddJobModalProps {
  open: boolean;
  onClose: () => void;
  onJobAdded: (newJob: Job) => void;
}

export function AddJobModal({ open, onClose, onJobAdded }: AddJobModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("Remote");
  const [salaryMin, setSalaryMin] = useState(130000);
  const [salaryMax, setSalaryMax] = useState(160000);
  const [employmentType, setEmploymentType] = useState<"Full-time" | "Contract" | "Internship">("Full-time");
  const [skillsInput, setSkillsInput] = useState("React 19, TypeScript, Next.js, Node.js");
  const [summary, setSummary] = useState("");

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !company) return;

    setSubmitting(true);
    const skillsList = skillsInput.split(",").map((s) => s.trim()).filter(Boolean);

    const newJobPayload = {
      title,
      company,
      companyInitial: company.charAt(0).toUpperCase(),
      location,
      salaryMin: Number(salaryMin),
      salaryMax: Number(salaryMax),
      employmentType,
      skills: skillsList,
      summary: summary || `Exciting technical role for ${title} at ${company}.`,
      matchScore: 92,
      postedDaysAgo: 0,
      responsibilities: ["Develop production web features", "Optimize API endpoints"],
      requirements: ["B.Tech CS / IT Degree", "Strong proficiency in modern JavaScript"],
      benefits: ["Health Insurance", "Stock Options", "Flexible Hours"],
    };

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newJobPayload),
      });

      const json = await res.json();
      if (res.ok && json.success && json.data) {
        onJobAdded(json.data);
      } else {
        // Fallback local append
        onJobAdded({
          id: `job-${Date.now()}`,
          ...newJobPayload,
        });
      }
    } catch {
      // Local fallback
      onJobAdded({
        id: `job-${Date.now()}`,
        ...newJobPayload,
      });
    } finally {
      setSubmitting(false);
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col rounded-xl border border-outline-variant bg-surface-container-high shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4 bg-surface-container">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Plus className="size-4" />
            </div>
            <div>
              <h2 className="text-headline-sm font-bold text-on-surface">Add New Job Drive</h2>
              <p className="text-body-sm text-on-surface-variant">Post a new engineering role for candidates</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Job Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Full Stack Engineer"
                required
                className="bg-surface"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Company Name</Label>
              <Input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Stripe"
                required
                className="bg-surface"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Location</Label>
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Remote, San Francisco"
                required
                className="bg-surface"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Employment Type</Label>
              <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value as any)}
                className="h-10 rounded-md border border-input bg-surface px-3 text-body-sm text-on-surface outline-none"
              >
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Min Salary ($ USD)</Label>
              <Input
                type="number"
                value={salaryMin}
                onChange={(e) => setSalaryMin(Number(e.target.value))}
                required
                className="bg-surface"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Max Salary ($ USD)</Label>
              <Input
                type="number"
                value={salaryMax}
                onChange={(e) => setSalaryMax(Number(e.target.value))}
                required
                className="bg-surface"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="label-caps text-label-md text-on-surface-variant">Skills Required (comma-separated)</Label>
            <Input
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="React 19, Next.js, TypeScript, PostgreSQL"
              className="bg-surface"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="label-caps text-label-md text-on-surface-variant">Job Summary</Label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={3}
              placeholder="Provide a brief role summary and responsibilities..."
              className="w-full rounded-md border border-input bg-surface p-3 text-body-sm text-on-surface outline-none"
            />
          </div>

          <div className="border-t border-outline-variant pt-4 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Creating…
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  Post Job Drive
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
