import { z } from "zod";

export const listJobsQuerySchema = z.object({
  query: z.string().optional().default(""),
  location: z.string().optional().default("All Locations"),
  employmentType: z.enum(["Full-time", "Contract", "Internship"]).optional(),
  salaryMin: z.coerce.number().optional().default(0),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(50).optional().default(10),
});

export type ListJobsQuery = z.infer<typeof listJobsQuerySchema>;

export const createJobSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters long"),
  company: z.string().min(2, "Company name is required"),
  location: z.string().min(2, "Location is required"),
  employmentType: z.enum(["Full-time", "Contract", "Internship"]),
  salaryMin: z.number().nonnegative(),
  salaryMax: z.number().nonnegative(),
  skills: z.array(z.string()).min(1, "At least one skill is required"),
  summary: z.string().min(10, "Summary must be at least 10 characters"),
  responsibilities: z.array(z.string()).default([]),
  requirements: z.array(z.string()).default([]),
  benefits: z.array(z.string()).optional().default([]),
  isFeatured: z.boolean().optional().default(false),
});

export type CreateJobInput = z.infer<typeof createJobSchema>;

export const updateJobSchema = createJobSchema.partial();
export type UpdateJobInput = z.infer<typeof updateJobSchema>;
