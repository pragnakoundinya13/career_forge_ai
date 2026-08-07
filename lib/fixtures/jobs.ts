import type { Job } from "@/lib/types";

export const jobs: Job[] = [
  {
    id: "staff-fullstack-nexus",
    title: "Staff Full Stack Engineer",
    company: "NexusTech Solutions",
    companyInitial: "N",
    location: "Remote (US)",
    employmentType: "Full-time",
    salaryMin: 160000,
    salaryMax: 210000,
    postedDaysAgo: 1,
    matchScore: 98,
    skills: ["React", "Node.js", "System Design"],
    summary:
      "Own high-leverage product surfaces end-to-end at a fast-moving infrastructure company.",
    responsibilities: [
      "Design and ship full-stack features across the core product.",
      "Drive system design reviews and own critical infrastructure paths.",
      "Mentor mid-level engineers on architecture and reliability.",
    ],
    requirements: [
      "6+ years building production web applications.",
      "Deep expertise in React, TypeScript, and Node.js.",
      "Strong distributed-systems fundamentals.",
    ],
    benefits: [
      "100% covered health premiums",
      "$5k annual learning stipend",
      "Remote-first policy",
    ],
    isFeatured: true,
  },
  {
    id: "sr-frontend-dataflow",
    title: "Senior Frontend Developer",
    company: "DataFlow Analytics",
    companyInitial: "D",
    location: "New York, NY (Hybrid)",
    employmentType: "Full-time",
    salaryMin: 140000,
    salaryMax: 170000,
    postedDaysAgo: 2,
    matchScore: 92,
    skills: ["React", "TypeScript", "D3.js"],
    summary:
      "Build data visualization surfaces for an enterprise analytics platform.",
    responsibilities: [
      "Build accessible, performant dashboards and charts.",
      "Collaborate with designers to ship polished data views.",
      "Improve frontend tooling and test coverage.",
    ],
    requirements: [
      "4+ years of React and TypeScript experience.",
      "Comfort with data visualization libraries (D3.js).",
      "Strong sense of product craft and accessibility.",
    ],
    benefits: [
      "Hybrid schedule with 3 days in office",
      "401k match",
      "Annual conference budget",
    ],
  },
  {
    id: "uiux-cloudscale",
    title: "UI/UX Engineer",
    company: "CloudScale",
    companyInitial: "C",
    location: "Remote (Global)",
    employmentType: "Full-time",
    salaryMin: 130000,
    salaryMax: 160000,
    postedDaysAgo: 7,
    matchScore: 88,
    skills: ["Figma", "React", "Tailwind"],
    summary:
      "Bridge design and engineering on a distributed cloud platform.",
    responsibilities: [
      "Translate Figma designs into production React components.",
      "Maintain the design-system component library.",
      "Run usability reviews with product teams.",
    ],
    requirements: [
      "Experience shipping design systems.",
      "Proficiency in React and modern CSS.",
      "Portfolio demonstrating craft.",
    ],
    benefits: [
      "Fully remote",
      "Equity package",
      "Home office stipend",
    ],
  },
  {
    id: "backend-engineer-quantum",
    title: "Backend Engineer",
    company: "Quantum Data",
    companyInitial: "Q",
    location: "Austin, TX (On-site)",
    employmentType: "Full-time",
    salaryMin: 125000,
    salaryMax: 155000,
    postedDaysAgo: 4,
    matchScore: 84,
    skills: ["Go", "PostgreSQL", "Kafka"],
    summary:
      "Build resilient data pipelines powering real-time analytics products.",
    responsibilities: [
      "Design and operate high-throughput ingestion pipelines.",
      "Own service reliability and observability.",
      "Collaborate on data model evolution.",
    ],
    requirements: [
      "Strong Go or Java backend experience.",
      "Experience with streaming platforms (Kafka).",
      "Familiarity with cloud infrastructure.",
    ],
    benefits: [
      "On-site with relocation support",
      "Health, dental, and vision",
      "Learning budget",
    ],
  },
  {
    id: "ml-engineer-vertex",
    title: "Machine Learning Engineer",
    company: "Vertex Labs",
    companyInitial: "V",
    location: "Seattle, WA (Hybrid)",
    employmentType: "Full-time",
    salaryMin: 150000,
    salaryMax: 195000,
    postedDaysAgo: 3,
    matchScore: 79,
    skills: ["Python", "PyTorch", "MLOps"],
    summary:
      "Productionize ML models for search and recommendation systems.",
    responsibilities: [
      "Train and serve ranking models at scale.",
      "Build evaluation harnesses and offline metrics.",
      "Partner with research on model iteration.",
    ],
    requirements: [
      "Production ML experience with PyTorch.",
      "Solid Python and software engineering skills.",
      "Experience with model serving infrastructure.",
    ],
    benefits: [
      "Hybrid schedule",
      "Wellness stipend",
      "Unlimited PTO",
    ],
  },
  {
    id: "devops-sre-edge",
    title: "DevOps Engineer",
    company: "Edge Networks",
    companyInitial: "E",
    location: "Remote (US)",
    employmentType: "Contract",
    salaryMin: 110000,
    salaryMax: 140000,
    postedDaysAgo: 6,
    matchScore: 71,
    skills: ["Terraform", "Kubernetes", "CI/CD"],
    summary:
      "Automate and secure a multi-region edge infrastructure.",
    responsibilities: [
      "Manage Kubernetes clusters across regions.",
      "Automate provisioning with Terraform.",
      "Improve CI/CD reliability and speed.",
    ],
    requirements: [
      "Hands-on Kubernetes and Terraform experience.",
      "Scripting proficiency (Bash/Python).",
      "On-call rotation availability.",
    ],
    benefits: [
      "Contract with hourly rate",
      "Flexible schedule",
      "Remote-first",
    ],
  },
  {
    id: "frontend-intern-cloudscale",
    title: "Frontend Engineer Intern",
    company: "CloudScale",
    companyInitial: "C",
    location: "Remote (Global)",
    employmentType: "Internship",
    salaryMin: 0,
    salaryMax: 0,
    postedDaysAgo: 2,
    matchScore: 90,
    skills: ["React", "TypeScript", "HTML/CSS"],
    summary:
      "Six-month paid internship building developer tooling and dashboards.",
    responsibilities: [
      "Ship real features with a product team.",
      "Participate in code reviews and design sessions.",
      "Present a final project to leadership.",
    ],
    requirements: [
      "Currently enrolled in a CS program.",
      "Foundational React and TypeScript.",
      "Strong communication skills.",
    ],
    benefits: [
      "Paid internship",
      "Mentorship program",
      "Hire-eligible upon graduation",
    ],
  },
];

export function getJobById(id: string): Job | undefined {
  return jobs.find((job) => job.id === id);
}
