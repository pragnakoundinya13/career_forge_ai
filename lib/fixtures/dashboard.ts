export interface DashboardDeadline {
  title: string;
  meta: string;
  urgent: boolean;
}

export interface DashboardMatch {
  companyInitial: string;
  title: string;
  company: string;
  location: string;
  matchScore: number;
  skills: string[];
  missing?: string;
}

export interface DashboardActionItem {
  id: string;
  title: string;
  meta?: string;
  priority?: boolean;
  done?: boolean;
}

export const dashboardFixture = {
  firstName: "Alex",
  activeApplications: 12,
  applicationsThisWeek: 3,
  inReview: 5,
  interviewing: 2,
  readinessScore: 87,
  readinessNote:
    "Strong fit for Full-Stack roles. Improve System Design score to hit 90%.",
  deadlines: [
    { title: "Stripe Take-home", meta: "Today, 11:59 PM", urgent: true },
    { title: "Vercel 1st Round", meta: "Tomorrow, 10:00 AM", urgent: false },
  ] as DashboardDeadline[],
  velocity: [
    { day: "Mon", value: 3 },
    { day: "Tue", value: 5 },
    { day: "Wed", value: 8 },
    { day: "Thu", value: 4 },
    { day: "Fri", value: 6 },
    { day: "Sat", value: 9 },
    { day: "Sun", value: 7 },
  ],
  matches: [
    {
      companyInitial: "P",
      title: "Senior Frontend Engineer",
      company: "Palantir",
      location: "Remote, US",
      matchScore: 94,
      skills: ["React", "TypeScript"],
      missing: "GraphQL",
    },
    {
      companyInitial: "N",
      title: "Full Stack Developer",
      company: "Netflix",
      location: "Los Gatos, CA",
      matchScore: 88,
      skills: ["Node.js", "AWS"],
    },
  ] as DashboardMatch[],
  actionItems: [
    {
      id: "mock",
      title: "Complete System Design Mock",
      meta: "Est. 45m",
    },
    {
      id: "stripe",
      title: "Review Stripe API Docs",
      meta: "High Priority for Take-home",
      priority: true,
    },
    {
      id: "linkedin",
      title: "Update LinkedIn Headline",
      done: true,
    },
  ] as DashboardActionItem[],
  isDemo: true,
};
