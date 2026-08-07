import { z } from "zod";

export const listStudentsQuerySchema = z.object({
  status: z.enum(["Interviewing", "Active Seeking", "Placed"]).optional(),
  query: z.string().optional().default(""),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(50).optional().default(10),
});

export type ListStudentsQuery = z.infer<typeof listStudentsQuerySchema>;

export const updateStudentSchema = z.object({
  status: z.enum(["Interviewing", "Active Seeking", "Placed"]).optional(),
  statusCompany: z.string().optional(),
  readinessScore: z.number().int().min(0).max(100).optional(),
  skills: z.array(z.string()).optional(),
});

export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;
