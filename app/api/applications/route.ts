import { NextRequest } from "next/server";
import { requireAuth, requireRole } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { createApplicationSchema } from "@/lib/validations/application";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";
import { applications as fixtureApplications } from "@/lib/fixtures/applications";

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    if (isSupabaseConfigured) {
      let query = supabaseServer
        .from("applications")
        .select("*, jobs(title, location, companies(name))");

      if (user.role === "STUDENT") {
        query = query.eq("student_id", user.id);
      }

      const { data, error } = await query.order("applied_at", { ascending: false });

      if (error) {
        throw new ApiError("INTERNAL_ERROR", error.message, 500);
      }

      const formatted = (data || []).map((row: any) => ({
        id: row.id,
        role: row.jobs?.title || "Software Engineer",
        company: row.jobs?.companies?.name || "Company",
        location: row.jobs?.location || "San Francisco, CA",
        status: row.status,
        salary: "$150,000",
        matchScore: 92,
        appliedDate: new Date(row.applied_at).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
        nextStep: row.next_step,
        notes: row.notes,
      }));

      return successResponse(formatted, { total: formatted.length, role: user.role });
    }

    return successResponse(fixtureApplications, { total: fixtureApplications.length, role: user.role });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const studentUser = await requireRole(req, ["STUDENT"]);
    const body = await req.json();
    const validated = createApplicationSchema.parse(body);

    if (isSupabaseConfigured) {
      // 1. Check duplicate application (Conflict 409)
      const { data: existing } = await supabaseServer
        .from("applications")
        .select("id")
        .eq("student_id", studentUser.id)
        .eq("job_id", validated.jobId)
        .single();

      if (existing) {
        throw new ApiError("CONFLICT", "You have already applied to this placement job drive.", 409);
      }

      // 2. Insert application into Supabase
      const { data, error } = await supabaseServer
        .from("applications")
        .insert([
          {
            student_id: studentUser.id,
            job_id: validated.jobId,
            status: "Applied",
            notes: validated.coverLetter,
          },
        ])
        .select("*, jobs(title, location, companies(name))")
        .single();

      if (error) {
        throw new ApiError("INTERNAL_ERROR", error.message, 500);
      }

      return successResponse(data, undefined, 201);
    }

    const newApp = {
      id: `app-${Date.now()}`,
      studentId: studentUser.id,
      jobId: validated.jobId,
      company: "Stripe",
      role: "Software Engineer",
      location: "San Francisco, CA",
      status: "Applied" as const,
      appliedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
    };

    return successResponse(newApp, undefined, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
