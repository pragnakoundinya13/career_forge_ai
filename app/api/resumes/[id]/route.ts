import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { updateResumeSchema } from "@/lib/validations/resume";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth(req);
    const { id } = await params;

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer
        .from("resumes")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        throw new ApiError("NOT_FOUND", `Resume '${id}' was not found.`, 404);
      }

      if (data.user_id !== user.id && user.role !== "ADMIN") {
        throw new ApiError("FORBIDDEN", "You are not authorized to view this resume.", 403);
      }

      return successResponse(data);
    }

    return successResponse({
      id,
      title: "Jane_Doe_FullStack_Resume_2026.pdf",
      fileUrl: "https://careerforge.ai/docs/resumes/jane_doe_2026.pdf",
      atsScore: 92,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth(req);
    const { id } = await params;
    const body = await req.json();
    const validated = updateResumeSchema.parse(body);

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer
        .from("resumes")
        .update(validated)
        .eq("id", id)
        .eq("user_id", user.id)
        .select()
        .single();

      if (error || !data) {
        throw new ApiError("NOT_FOUND", `Resume '${id}' was not found or unauthorized.`, 404);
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

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth(req);
    const { id } = await params;

    if (isSupabaseConfigured) {
      const { error } = await supabaseServer
        .from("resumes")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) {
        throw new ApiError("NOT_FOUND", `Resume '${id}' was not found or unauthorized.`, 404);
      }

      return successResponse({ id, deleted: true });
    }

    return successResponse({ id, deleted: true, message: `Resume '${id}' deleted successfully.` });
  } catch (error) {
    return handleApiError(error);
  }
}
