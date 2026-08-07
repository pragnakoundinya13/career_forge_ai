import type { StudentProfile } from "@/lib/types";

export const studentProfile: StudentProfile = {
  name: "Alex Chen",
  headline: "B.S. Computer Science",
  university: "Stanford University",
  degree: "B.S. Computer Science, Stanford University",
  location: "San Francisco, CA",
  graduation: "May 2025",
  semestersRemaining: 3,
  gpa: 3.85,
  gpaRank: "Top 10% of Cohort",
  coursework: [
    "Data Structures",
    "Algorithms",
    "Machine Learning",
    "Distributed Systems",
  ],
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Python", strong: true },
        { name: "TypeScript", strong: true },
        { name: "Java", strong: false },
        { name: "C++", strong: false },
        { name: "Go", strong: false },
      ],
    },
    {
      category: "Frameworks & Tools",
      items: [
        { name: "React", strong: true },
        { name: "Node.js", strong: true },
        { name: "Docker", strong: false },
        { name: "Kubernetes", strong: false },
        { name: "TensorFlow", strong: false },
        { name: "AWS", strong: false },
      ],
    },
  ],
  certifications: [
    {
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      issued: "Aug 2023",
    },
    {
      name: "DeepLearning.AI TensorFlow Developer",
      issuer: "Coursera",
      issued: "Jan 2024",
    },
  ],
  portfolio: [
    { label: "GitHub Profile", url: "https://github.com" },
    { label: "Personal Website", url: "https://example.com" },
  ],
  readinessScore: 82,
  readinessNote:
    "Highly competitive for Entry-Level Software Engineering roles.",
  isDemo: true,
};
