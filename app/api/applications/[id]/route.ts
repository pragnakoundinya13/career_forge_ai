import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { updateApplicationSchema } from "@/lib/validations/application";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth(req);
    const { id } = await params;
    const body = await req.json();
    const validated = updateApplicationSchema.parse(body);

    if (isSupabaseConfigured) {
      let query = supabaseServer
        .from("applications")
        .update({
          status: validated.stage,
          ...(validated.notes ? { notes: validated.notes } : {}),
          ...(validated.nextStep ? { next_step: validated.nextStep } : {}),
        })
        .eq("id", id);

      if (user.role === "STUDENT") {
        query = query.eq("student_id", user.id);
      }

      const { data, error } = await query.select().single();

      if (error || !data) {
        throw new ApiError("NOT_FOUND", `Application '${id}' was not found or unauthorized.`, 404);
      }

      return successResponse(data);
    }

    return successResponse({
      id,
      stage: validated.stage,
      notes: validated.notes,
      updated_at: new Date().toISOString(),
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth(req);
    const { id } = await params;

    if (isSupabaseConfigured) {
      let query = supabaseServer.from("applications").delete().eq("id", id);

      if (user.role === "STUDENT") {
        query = query.eq("student_id", user.id);
      }

      const { error } = await query;
      if (error) {
        throw new ApiError("NOT_FOUND", `Application '${id}' could not be deleted.`, 404);
      }

      return successResponse({ id, withdrawn: true });
    }

    return successResponse({ id, withdrawn: true, message: `Application '${id}' withdrawn.` });
  } catch (error) {
    return handleApiError(error);
  }
}
