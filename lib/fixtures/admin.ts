import type { AdminStudent } from "@/lib/types";

export const adminStudents: AdminStudent[] = [
  {
    name: "Alex Sterling",
    email: "alex.s@university.edu",
    initials: "AS",
    cohort: "Fall 2023 - CS",
    skills: ["React", "Node.js", "AWS"],
    status: "Interviewing",
  },
  {
    name: "Jamie Lin",
    email: "jamie.l@university.edu",
    initials: "JL",
    cohort: "Spring 2024 - DS",
    skills: ["Python", "TensorFlow"],
    status: "Active Seeking",
  },
  {
    name: "Morgan Reed",
    email: "morgan.r@university.edu",
    initials: "MR",
    cohort: "Fall 2023 - SE",
    skills: ["Java", "Spring Boot"],
    status: "Placed",
    statusCompany: "Stripe",
  },
  {
    name: "Priya Nair",
    email: "priya.n@university.edu",
    initials: "PN",
    cohort: "Fall 2023 - CS",
    skills: ["Go", "Kubernetes", "Docker"],
    status: "Active Seeking",
  },
  {
    name: "Diego Alvarez",
    email: "diego.a@university.edu",
    initials: "DA",
    cohort: "Spring 2024 - IT",
    skills: ["TypeScript", "React", "GraphQL"],
    status: "Interviewing",
  },
];

export const adminStats = {
  activeJobPostings: 412,
  activePostingsNote: "Across 56 tech partners",
  upcomingVisits: 14,
  upcomingVisitsNote: "Next: Google on Oct 24",
  rosterTotal: 145,
  isDemo: true,
};
