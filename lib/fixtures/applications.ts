import type { Application } from "@/lib/types";

export const applicationColumns: {
  stage: Application["stage"];
  accent?: "error" | "tertiary" | "primary" | "secondary";
}[] = [
  { stage: "Applied", accent: "secondary" },
  { stage: "Assessment", accent: "tertiary" },
  { stage: "Technical", accent: "primary" },
  { stage: "HR" },
  { stage: "Offer", accent: "primary" },
];

export const applications: Application[] = [
  {
    id: "app-stripe",
    company: "Stripe",
    companyInitial: "S",
    role: "Frontend Engineer",
    location: "Remote",
    stage: "Applied",
    date: "Oct 12",
  },
  {
    id: "app-anthropic",
    company: "Anthropic",
    companyInitial: "A",
    role: "Research Scientist",
    location: "San Francisco",
    stage: "Applied",
    date: "Oct 14",
  },
  {
    id: "app-google",
    company: "Google",
    companyInitial: "G",
    role: "SWE L3",
    location: "Mountain View",
    stage: "Assessment",
    date: "Oct 08",
    dueDate: "Oct 18",
    checklist: "HackerRank Test",
  },
  {
    id: "app-netflix",
    company: "Netflix",
    companyInitial: "N",
    role: "UI Engineer",
    location: "Los Gatos",
    stage: "Technical",
    date: "Oct 05",
    notes:
      "Review System Design concepts. Focus on streaming optimization and CDN trade-offs.",
  },
];
