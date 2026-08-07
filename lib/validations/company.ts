import { z } from "zod";

export const listCompaniesQuerySchema = z.object({
  query: z.string().optional().default(""),
  location: z.string().optional().default("All"),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(50).optional().default(10),
});

export type ListCompaniesQuery = z.infer<typeof listCompaniesQuerySchema>;

export const createCompanySchema = z.object({
  name: z.string().min(2, "Company name must be at least 2 characters"),
  logoUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  website: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  description: z.string().min(10, "Description must be at least 10 characters"),
  location: z.string().min(2, "Location is required"),
});

export type CreateCompanyInput = z.infer<typeof createCompanySchema>;

export const updateCompanySchema = createCompanySchema.partial();
export type UpdateCompanyInput = z.infer<typeof updateCompanySchema>;
