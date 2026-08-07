export type EmploymentType = "Full-time" | "Contract" | "Internship";

export interface Job {
  id: string;
  title: string;
  company: string;
  companyInitial: string;
  location: string;
  employmentType: EmploymentType;
  salaryMin: number;
  salaryMax: number;
  postedDaysAgo: number;
  matchScore: number;
  skills: string[];
  missingSkills?: string[];
  summary: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  isFeatured?: boolean;
}

export type ApplicationStage =
  | "Applied"
  | "Assessment"
  | "Technical"
  | "HR"
  | "Offer";

export interface Application {
  id: string;
  company: string;
  companyInitial: string;
  role: string;
  location: string;
  stage: ApplicationStage;
  date: string;
  dueDate?: string;
  notes?: string;
  checklist?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  issued: string;
}

export interface StudentProfile {
  name: string;
  headline: string;
  university: string;
  degree: string;
  location: string;
  graduation: string;
  semestersRemaining: number;
  gpa: number;
  gpaRank: string;
  coursework: string[];
  skills: { category: string; items: { name: string; strong: boolean }[] }[];
  certifications: Certification[];
  portfolio: { label: string; url: string }[];
  readinessScore: number;
  readinessNote: string;
  isDemo: boolean;
}

export interface ResumeCheck {
  label: string;
  status: "pass" | "warn";
}

export interface ResumeAnalysis {
  score: number;
  verdict: string;
  summary: string;
  checks: ResumeCheck[];
  foundKeywords: string[];
  missingKeywords: string[];
  insights: { icon: string; title: string; detail: string }[];
  isDemo: boolean;
}

export type AssistantRole = "assistant" | "user";

export interface AssistantMessage {
  id: string;
  role: AssistantRole;
  text: string;
  timestamp: string;
  status?: "typing" | "done";
  actions?: string[];
}

export interface AssistantContext {
  targetRole: string;
  industry: string;
}

export type StudentStatus = "Interviewing" | "Active Seeking" | "Placed";

export interface AdminStudent {
  name: string;
  email: string;
  initials: string;
  cohort: string;
  skills: string[];
  status: StudentStatus;
  statusCompany?: string;
}
