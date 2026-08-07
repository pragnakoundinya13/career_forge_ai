"use client";

import { useState } from "react";
import {
  Pencil,
  FileText,
  Clock,
  Bell,
  Sparkles,
  Plus,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DeadlineManager } from "./DeadlineManager";
import { ReminderManager } from "./ReminderManager";
import { AcademicProfileDrawer, AcademicProfileData } from "@/components/profile/AcademicProfileDrawer";
import { studentProfile } from "@/lib/fixtures/student";
import { SuccessAlert } from "@/components/shared/SuccessAlert";

export function StudentProductivitySection() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const [profileData, setProfileData] = useState<AcademicProfileData>({
    fullName: studentProfile.name,
    college: "School of Engineering & Technology",
    university: "State Institute of Technology",
    branch: "Computer Science & Engineering",
    semester: "Semester 6",
    cgpa: studentProfile.gpa,
    skills: ["React 19", "TypeScript", "Next.js", "Node.js", "PostgreSQL"],
    certifications: ["AWS Certified Developer"],
    projects: ["Collaborative Code Editor", "Placement Analytics Co-pilot"],
    internships: ["Software Engineering Intern @ Tech Corp"],
    resumeUrl: "https://careerforge.ai/resumes/demo-student.pdf",
    linkedInUrl: "https://linkedin.com/in/demostudent",
    githubUrl: "https://github.com/demostudent",
    careerGoals: "Targeting SDE-1 and Full Stack Placement Drives",
  });

  function handleSaveProfile(updated: AcademicProfileData) {
    setProfileData(updated);
    setNotification("Academic Profile updated successfully.");
    setTimeout(() => setNotification(null), 3500);
  }

  return (
    <div className="flex flex-col gap-6">
      {notification && (
        <SuccessAlert title="Notification" description={notification} />
      )}

      {/* Quick Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-outline-variant bg-surface-container-low p-4">
        <div>
          <h2 className="text-label-lg font-bold text-on-surface">Student Productivity Terminal</h2>
          <p className="text-body-sm text-on-surface-variant">
            Manage academic metrics, deadlines, and placement preparation reminders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setDrawerOpen(true)}
            className="hover:border-primary hover:text-primary transition-all active:scale-95"
          >
            <Pencil className="size-3.5" />
            Edit Profile
          </Button>

          <Button
            size="sm"
            variant="outline"
            render={<Link href="/student/resumes" />}
            className="hover:border-primary hover:text-primary transition-all"
          >
            <FileText className="size-3.5" />
            Upload Resume
          </Button>

          <Button
            size="sm"
            variant="outline"
            render={<Link href="/student/jobs" />}
            className="hover:border-primary hover:text-primary transition-all"
          >
            <Sparkles className="size-3.5" />
            Explore Matches
          </Button>
        </div>
      </div>

      {/* Grid: Deadlines & Reminders */}
      <div className="grid gap-6 lg:grid-cols-2">
        <DeadlineManager />
        <ReminderManager />
      </div>

      {/* Side Drawer */}
      <AcademicProfileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialData={profileData}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
