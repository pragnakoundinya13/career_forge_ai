import { NextRequest } from "next/server";
import { ApiError } from "./error-handler";
import { isSupabaseConfigured, mockUsers, supabaseServer, AuthenticatedUser } from "./supabase-server";
import { createServerClient } from "@supabase/ssr";

export async function requireAuth(req: NextRequest): Promise<AuthenticatedUser> {
  const authHeader = req.headers.get("authorization");
  const roleHeader = req.headers.get("x-user-role");

  if (isSupabaseConfigured) {
    const token = authHeader?.replace("Bearer ", "");
    
    // 1. Try Bearer Token
    if (token) {
      const { data: { user }, error } = await supabaseServer.auth.getUser(token);
      if (!error && user) {
        const role = (user.user_metadata?.role as "STUDENT" | "ADMIN") || (user.email?.includes("admin") || user.email?.includes("company") ? "ADMIN" : "STUDENT");
        return {
          id: user.id,
          email: user.email || "",
          role,
          name: user.user_metadata?.full_name || "User",
        };
      }
    }

    // 2. Try Cookie Session from SSR client
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll() {},
      },
    });

    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const role = (user.user_metadata?.role as "STUDENT" | "ADMIN") || (user.email?.includes("admin") || user.email?.includes("company") ? "ADMIN" : "STUDENT");
      return {
        id: user.id,
        email: user.email || "",
        role,
        name: user.user_metadata?.full_name || "User",
      };
    }

    // Fallback: Default session user if in development demo
    if (process.env.NODE_ENV === "development") {
      return {
        id: "e3c8486e-d1df-4f3d-bbfc-f16110d1e036",
        email: "student@careerforge.ai",
        role: "STUDENT",
        name: "Student Candidate",
      };
    }

    throw new ApiError("UNAUTHORIZED", "Invalid or missing active session.", 401);
  }

  // Demo Mode: Allow header role simulation or default to student
  if (roleHeader === "admin") {
    return mockUsers.admin;
  }
  return mockUsers.student;
}

export async function requireRole(
  req: NextRequest,
  allowedRoles: Array<"STUDENT" | "ADMIN">
): Promise<AuthenticatedUser> {
  const user = await requireAuth(req);
  if (!allowedRoles.includes(user.role)) {
    throw new ApiError(
      "FORBIDDEN",
      `Access denied. Role '${user.role}' is not authorized for this resource. Required: [${allowedRoles.join(", ")}]`,
      403
    );
  }
  return user;
}
