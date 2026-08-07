"use client";

import { useState } from "react";
import { Info, Sparkles, Check } from "lucide-react";

export function SampleDataBadge() {
  const [loaded, setLoaded] = useState(false);

  function handleLoadSampleData() {
    if (typeof window !== "undefined") {
      const sampleProfile = {
        name: "Pragna Demo Candidate",
        degree: "B.Tech Computer Science & Engineering",
        college: "School of Engineering & Technology",
        university: "State Institute of Technology",
        branch: "Computer Science",
        semester: "Semester 6",
        gpa: 8.85,
        coursework: ["Data Structures", "Operating Systems", "System Design", "Web Architecture"],
        skills: ["React 19", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "TailwindCSS"],
        certifications: ["AWS Certified Developer", "Meta Frontend Professional"],
        projects: ["Collaborative Code Editor", "AI Placement Co-pilot"],
        careerGoals: "Targeting Senior Full Stack Engineer Placement Drives",
      };

      localStorage.setItem("careerforge_sample_profile", JSON.stringify(sampleProfile));
      setLoaded(true);
      setTimeout(() => setLoaded(false), 3500);

      // Trigger a soft refresh notification
      window.dispatchEvent(new Event("storage"));
    }
  }

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleLoadSampleData}
        className="label-caps inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-label-sm font-semibold text-primary transition-all hover:bg-primary hover:text-on-primary active:scale-95 shadow-sm"
        title="Click to populate realistic sample student profile & placement metrics"
      >
        <Sparkles className="size-3.5" aria-hidden="true" />
        {loaded ? "Sample Data Loaded" : "Load Sample Data"}
      </button>

      {loaded && (
        <div className="absolute left-0 top-9 z-50 flex items-center gap-1.5 rounded-lg border border-primary/30 bg-surface-bright px-3 py-1.5 text-label-sm text-on-surface shadow-xl animate-in fade-in zoom-in-95 whitespace-nowrap">
          <Check className="size-3.5 text-primary" />
          <span>Sample profile & metrics populated!</span>
        </div>
      )}
    </div>
  );
}
