"use client";

import { useState } from "react";
import {
  X,
  User,
  BookOpen,
  Briefcase,
  Globe,
  CheckCircle2,
  AlertCircle,
  Save,
  GraduationCap,
  Award,
  Link as LinkIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface AcademicProfileData {
  fullName: string;
  college: string;
  university: string;
  branch: string;
  semester: string;
  cgpa: number;
  skills: string[];
  certifications: string[];
  projects: string[];
  internships: string[];
  resumeUrl?: string;
  linkedInUrl?: string;
  githubUrl?: string;
  careerGoals: string;
}

interface AcademicProfileDrawerProps {
  open: boolean;
  onClose: () => void;
  initialData: AcademicProfileData;
  onSave: (updated: AcademicProfileData) => void;
}

export function AcademicProfileDrawer({
  open,
  onClose,
  initialData,
  onSave,
}: AcademicProfileDrawerProps) {
  const [activeTab, setActiveTab] = useState<"general" | "academics" | "projects" | "socials">("general");
  const [formData, setFormData] = useState<AcademicProfileData>(initialData);
  const [skillsInput, setSkillsInput] = useState(initialData.skills.join(", "));
  const [certificationsInput, setCertificationsInput] = useState(initialData.certifications.join(", "));

  if (!open) return null;

  // Calculate Profile Completion Percentage
  const fields = [
    formData.fullName,
    formData.college,
    formData.university,
    formData.branch,
    formData.semester,
    formData.cgpa > 0,
    formData.skills.length > 0,
    formData.certifications.length > 0,
    formData.projects.length > 0,
    formData.resumeUrl,
    formData.linkedInUrl,
    formData.githubUrl,
    formData.careerGoals,
  ];
  const completedCount = fields.filter(Boolean).length;
  const completionPercentage = Math.round((completedCount / fields.length) * 100);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const updatedSkills = skillsInput.split(",").map((s) => s.trim()).filter(Boolean);
    const updatedCerts = certificationsInput.split(",").map((c) => c.trim()).filter(Boolean);

    const updated: AcademicProfileData = {
      ...formData,
      skills: updatedSkills,
      certifications: updatedCerts,
    };

    onSave(updated);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="flex h-full w-full max-w-xl flex-col border-l border-outline-variant bg-surface-container-high shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4 bg-surface-container">
          <div>
            <h2 className="text-headline-sm font-bold text-on-surface">Academic Profile Manager</h2>
            <p className="text-body-sm text-on-surface-variant">Update academic metrics & career preferences</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Completion Bar Banner */}
        <div className="border-b border-outline-variant/60 bg-surface-container-low px-6 py-3">
          <div className="flex items-center justify-between text-label-sm">
            <span className="font-semibold text-on-surface">Profile Completion Index</span>
            <span className="font-bold text-primary">{completionPercentage}% Complete</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-variant">
            <div
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-on-surface-variant">
            <span className={formData.certifications.length > 0 ? "text-emerald-400 font-semibold" : "text-amber-400"}>
              {formData.certifications.length > 0 ? "✓" : "○"} Certifications
            </span>
            <span className={formData.githubUrl ? "text-emerald-400 font-semibold" : "text-amber-400"}>
              {formData.githubUrl ? "✓" : "○"} GitHub Linked
            </span>
            <span className={formData.resumeUrl ? "text-emerald-400 font-semibold" : "text-amber-400"}>
              {formData.resumeUrl ? "✓" : "○"} Resume Uploaded
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-outline-variant/60 bg-surface-container px-6">
          {[
            { id: "general", label: "General", icon: User },
            { id: "academics", label: "Academics", icon: GraduationCap },
            { id: "projects", label: "Projects", icon: Briefcase },
            { id: "socials", label: "Socials & Resume", icon: LinkIcon },
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 border-b-2 px-3 py-3 text-label-sm font-semibold transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <IconComp className="size-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {activeTab === "general" && (
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">Full Name</Label>
                <Input
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                  className="bg-surface"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">Institution / College</Label>
                <Input
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  required
                  className="bg-surface"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">University</Label>
                <Input
                  value={formData.university}
                  onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                  required
                  className="bg-surface"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">Career Goals & Aspirations</Label>
                <textarea
                  value={formData.careerGoals}
                  onChange={(e) => setFormData({ ...formData, careerGoals: e.target.value })}
                  rows={3}
                  className="w-full rounded-md border border-input bg-surface p-3 text-body-sm text-on-surface outline-none"
                  placeholder="Targeting Tier-1 Senior Full Stack & SDE-1 Placement Drives..."
                />
              </div>
            </div>
          )}

          {activeTab === "academics" && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label className="label-caps text-label-md text-on-surface-variant">Branch / Major</Label>
                  <Input
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    required
                    className="bg-surface"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="label-caps text-label-md text-on-surface-variant">Semester</Label>
                  <Input
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                    required
                    className="bg-surface"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">Cumulative CGPA (out of 10)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={formData.cgpa}
                  onChange={(e) => setFormData({ ...formData, cgpa: parseFloat(e.target.value) || 0 })}
                  required
                  className="bg-surface"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">Technical Skills (comma-separated)</Label>
                <Input
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  placeholder="React 19, Next.js, TypeScript, Node.js, PostgreSQL"
                  className="bg-surface"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">Certifications (comma-separated)</Label>
                <Input
                  value={certificationsInput}
                  onChange={(e) => setCertificationsInput(e.target.value)}
                  placeholder="AWS Developer Associate, Meta Frontend Professional"
                  className="bg-surface"
                />
              </div>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">Featured Technical Projects</Label>
                <textarea
                  value={formData.projects.join("\n")}
                  onChange={(e) => setFormData({ ...formData, projects: e.target.value.split("\n") })}
                  rows={4}
                  className="w-full rounded-md border border-input bg-surface p-3 text-body-sm text-on-surface outline-none"
                  placeholder="1. Collaborative Code Editor (Next.js, WebSockets, Redis)&#10;2. Placement Analytics Platform (Supabase, React 19)"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">Internship & Work Experience</Label>
                <textarea
                  value={formData.internships.join("\n")}
                  onChange={(e) => setFormData({ ...formData, internships: e.target.value.split("\n") })}
                  rows={3}
                  className="w-full rounded-md border border-input bg-surface p-3 text-body-sm text-on-surface outline-none"
                  placeholder="Software Engineering Intern @ Tech Corp (Summer 2025)"
                />
              </div>
            </div>
          )}

          {activeTab === "socials" && (
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">GitHub Profile URL</Label>
                <Input
                  value={formData.githubUrl || ""}
                  onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                  placeholder="https://github.com/username"
                  className="bg-surface"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">LinkedIn Profile URL</Label>
                <Input
                  value={formData.linkedInUrl || ""}
                  onChange={(e) => setFormData({ ...formData, linkedInUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className="bg-surface"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="label-caps text-label-md text-on-surface-variant">ATS Resume File Link</Label>
                <Input
                  value={formData.resumeUrl || ""}
                  onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                  placeholder="https://careerforge.ai/resumes/my-resume.pdf"
                  className="bg-surface"
                />
              </div>
            </div>
          )}

          <div className="border-t border-outline-variant pt-4 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              <Save className="size-4" />
              Save Profile Data
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
