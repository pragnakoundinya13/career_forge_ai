import type { ResumeAnalysis } from "@/lib/types";

export const resumeAnalysis: ResumeAnalysis = {
  score: 78,
  verdict: "Fair",
  summary:
    "Your resume is decent, but lacks specific technical keywords mentioned in the job description. Formatting is ATS-friendly.",
  checks: [
    { label: "Formatting", status: "pass" },
    { label: "Length", status: "pass" },
    { label: "Keyword Match", status: "warn" },
    { label: "Action Verbs", status: "pass" },
  ],
  foundKeywords: ["React", "JavaScript", "REST APIs", "Agile"],
  missingKeywords: ["TypeScript", "GraphQL", "CI/CD pipelines"],
  insights: [
    {
      icon: "edit_note",
      title: "Quantify achievements",
      detail: 'Add metrics to "Improved page load times" (e.g., "by 40%").',
    },
    {
      icon: "title",
      title: "Update summary",
      detail:
        "Tailor professional summary to emphasize Frontend Architecture.",
    },
    {
      icon: "add_box",
      title: "Add missing skills",
      detail:
        "Incorporate TypeScript context into recent experience entries.",
    },
  ],
  isDemo: true,
};
