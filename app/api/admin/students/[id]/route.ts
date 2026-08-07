import { NextRequest } from "next/server";
import { requireRole } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { updateStudentSchema } from "@/lib/validations/student";
import { adminStudents } from "@/lib/fixtures/admin";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireRole(req, ["ADMIN"]);
    const { id } = await params;

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer
        .from("student_profiles")
        .select("*, profiles(*)")
        .eq("user_id", id)
        .single();

      if (error || !data) {
        throw new ApiError("NOT_FOUND", `Student profile '${id}' was not found.`, 404);
      }
      return successResponse(data);
    }

    const student = adminStudents.find((s) => s.email.includes(id) || s.name.toLowerCase().includes(id.toLowerCase()));
    if (!student) {
      return successResponse(adminStudents[0]);
    }
    return successResponse(student);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireRole(req, ["ADMIN"]);
    const { id } = await params;
    const body = await req.json();
    const validated = updateStudentSchema.parse(body);

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer
        .from("student_profiles")
        .update({
          ...(validated.readinessScore ? { readiness_score: validated.readinessScore } : {}),
          ...(validated.skills ? { skills: validated.skills } : {}),
        })
        .eq("user_id", id)
        .select()
        .single();

      if (error || !data) {
        throw new ApiError("NOT_FOUND", `Student profile '${id}' was not found for update.`, 404);
      }
      return successResponse(data);
    }

    return successResponse({
      id,
      ...validated,
      updated_at: new Date().toISOString(),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
