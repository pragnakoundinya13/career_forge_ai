import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "University email is required")
    .email("Please enter a valid email address (e.g., student@university.edu)"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z
    .string()
    .min(1, "University email is required")
    .email("Please enter a valid institutional email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  university: z.string().min(2, "University or institution name is required"),
  rollNumber: z.string().min(2, "Registration / Roll number is required"),
  role: z.enum(["STUDENT", "ADMIN"]).default("STUDENT"),
  branch: z.string().optional().nullable(),
  semester: z.string().optional().nullable(),
  cgpa: z.string().optional().nullable(),
  interests: z.array(z.string()).optional().default([]),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const candidateRegisterSchema = z.object({
  fullName: z
    .string()
    .transform((val) => val.trim())
    .pipe(z.string().min(2, "Full name must be at least 2 characters")),
  email: z
    .string()
    .transform((val) => val.trim().toLowerCase())
    .pipe(
      z
        .string()
        .min(1, "Email address is required")
        .email("Please enter a valid email address (e.g., alex@university.edu)")
    ),
  password: z
    .string()
    .transform((val) => val.trim())
    .pipe(z.string().min(6, "Password must be at least 6 characters long")),
  college: z
    .string()
    .transform((val) => val.trim())
    .pipe(z.string().min(2, "College / University name is required")),
});

export type CandidateRegisterInput = z.infer<typeof candidateRegisterSchema>;

