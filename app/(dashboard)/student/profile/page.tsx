"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  Code2,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Link as LinkIcon,
  MapPin,
  Pencil,
  Globe,
  Check,
} from "lucide-react";

import { SampleDataBadge } from "@/components/shared/SampleDataBadge";
import { Chip } from "@/components/shared/Chip";
import { CircularGauge } from "@/components/shared/CircularGauge";
import { SuccessAlert } from "@/components/shared/SuccessAlert";
import { Button } from "@/components/ui/button";
import { studentProfile as initialProfile } from "@/lib/fixtures/student";
import { EditProfileModal, StudentProfileData } from "@/components/profile/EditProfileModal";

export default function StudentProfilePage() {
  const [profile, setProfile] = useState<StudentProfileData>({
    name: initialProfile.name,
    degree: initialProfile.degree,
    email: "student@careerforge.ai",
    location: initialProfile.location,
    gpa: initialProfile.gpa,
    coursework: initialProfile.coursework,
    skills: initialProfile.skills,
    portfolio: initialProfile.portfolio,
  });

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  function handleSaveProfile(updated: StudentProfileData) {
    setProfile(updated);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3500);
  }

  return (
    <div className="flex flex-col gap-6">
      {saveSuccess && (
        <SuccessAlert
          title="Profile Updated Successfully"
          description="Your candidate profile changes have been saved."
        />
      )}

      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-outline-variant pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-20 shrink-0 items-center justify-center rounded-xl border border-outline-variant bg-surface-container-high text-headline-md font-bold text-primary">
            {profile.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <h1 className="text-headline-lg font-semibold text-on-surface">
              {profile.name}
            </h1>
            <p className="mt-1 flex items-center gap-1.5 text-body-md text-on-surface-variant">
              <GraduationCap className="size-4" aria-hidden="true" />
              {profile.degree}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-label-sm text-primary">
              <MapPin className="size-3.5" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <SampleDataBadge />
          <Button variant="outline" onClick={() => setEditModalOpen(true)}>
            <Pencil className="size-4" aria-hidden="true" />
            Edit Profile
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-8">
          {/* Academic */}
          <section className="rounded-xl border border-outline-variant bg-surface-container p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-headline-md text-on-surface">Academic Profile</h2>
              <BookOpen className="size-5 text-on-surface-variant" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-outline-variant/50 bg-surface p-4">
                <p className="label-caps text-label-sm text-on-surface-variant">
                  Cumulative GPA
                </p>
                <p className="mt-1 text-headline-md font-semibold text-primary">
                  {profile.gpa}
                </p>
                <p className="mt-1 text-label-sm text-on-surface-variant">
                  Top 5% of Cohort
                </p>
              </div>
              <div className="rounded-lg border border-outline-variant/50 bg-surface p-4">
                <p className="label-caps text-label-sm text-on-surface-variant">
                  Graduation
                </p>
                <p className="mt-1 text-headline-md text-on-surface">
                  {initialProfile.graduation}
                </p>
                <p className="mt-1 text-label-sm text-on-surface-variant">
                  2 Semesters Remaining
                </p>
              </div>
            </div>
            <div className="mt-4">
              <p className="label-caps mb-2 text-label-sm text-on-surface-variant">
                Key Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.coursework.map((course) => (
                  <Chip key={course} className="border-outline-variant/50 bg-surface-container-high">
                    {course}
                  </Chip>
                ))}
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="rounded-xl border border-outline-variant bg-surface-container p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-headline-md text-on-surface">Technical Skills</h2>
              <Code2 className="size-5 text-on-surface-variant" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-4">
              {profile.skills.map((group) => (
                <div key={group.category}>
                  <p className="label-caps mb-2 text-label-sm text-on-surface-variant">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <Chip key={skill.name} variant={skill.strong ? "primary" : "default"}>
                        {skill.name}
                      </Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-6 md:col-span-4">
          {/* Readiness */}
          <section className="relative flex flex-col items-center overflow-hidden rounded-xl border border-outline-variant bg-surface-container p-6">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
            <h3 className="label-caps z-10 mb-4 text-label-md text-on-surface-variant">
              Placement Readiness
            </h3>
            <div className="z-10">
              <CircularGauge value={initialProfile.readinessScore} size={144} />
            </div>
            <p className="z-10 mt-4 text-center text-body-sm text-on-surface">
              {initialProfile.readinessNote}
            </p>
          </section>

          {/* Portfolio */}
          <section className="rounded-xl border border-outline-variant bg-surface-container p-6">
            <h3 className="mb-4 flex items-center justify-between text-label-md text-on-surface-variant">
              Portfolio
              <LinkIcon className="size-4" aria-hidden="true" />
            </h3>
            <ul className="flex flex-col gap-2">
              {profile.portfolio.map((link, index) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 rounded-lg border border-outline-variant/50 bg-surface p-2 transition-colors hover:border-primary/50"
                  >
                    {index === 0 ? (
                      <GitBranch className="size-4 shrink-0 text-on-surface-variant transition-colors group-hover:text-primary" aria-hidden="true" />
                    ) : (
                      <Globe className="size-4 shrink-0 text-on-surface-variant transition-colors group-hover:text-primary" aria-hidden="true" />
                    )}
                    <span className="flex-1 text-label-md text-on-surface transition-colors group-hover:text-primary">
                      {link.label}
                    </span>
                    <ExternalLink className="size-3.5 text-on-surface-variant" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <EditProfileModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        initialData={profile}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
