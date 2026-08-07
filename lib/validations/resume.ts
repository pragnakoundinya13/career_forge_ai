import { z } from "zod";

export const createResumeSchema = z.object({
  title: z.string().min(2, "Resume title must be at least 2 characters"),
  fileUrl: z.string().url("File URL must be a valid URL").optional().or(z.literal("")),
  atsScore: z.number().int().min(0).max(100).optional().default(85),
  parsedKeywords: z.array(z.string()).optional().default([]),
  missingKeywords: z.array(z.string()).optional().default([]),
  isPrimary: z.boolean().optional().default(false),
});

export type CreateResumeInput = z.infer<typeof createResumeSchema>;

export const updateResumeSchema = createResumeSchema.partial();
export type UpdateResumeInput = z.infer<typeof updateResumeSchema>;
