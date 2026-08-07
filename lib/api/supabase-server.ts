import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-project.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://placeholder-project.supabase.co"
);

export const supabaseServer = createClient(supabaseUrl, supabaseKey);

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: "STUDENT" | "ADMIN";
  name: string;
}

export const mockUsers: Record<string, AuthenticatedUser> = {
  student: {
    id: "usr_student_01",
    email: "student@university.edu",
    role: "STUDENT",
    name: "Jane Doe",
  },
  admin: {
    id: "usr_admin_01",
    email: "admin@university.edu",
    role: "ADMIN",
    name: "Dr. Placement Officer",
  },
};
