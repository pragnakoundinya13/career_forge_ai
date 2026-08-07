import { z } from "zod";

export const createApplicationSchema = z.object({
  jobId: z.string().min(1, "Job ID is required"),
  resumeId: z.string().optional(),
  coverLetter: z.string().max(2000, "Cover letter cannot exceed 2000 characters").optional(),
});

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;

export const updateApplicationSchema = z.object({
  stage: z.enum(["Applied", "Under Review", "Interviewing", "Offered", "Rejected"]),
  notes: z.string().max(1000).optional(),
  nextStep: z.string().max(250).optional(),
});

export type UpdateApplicationInput = z.infer<typeof updateApplicationSchema>;
