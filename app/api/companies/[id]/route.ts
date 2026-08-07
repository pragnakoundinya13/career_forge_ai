import { NextRequest } from "next/server";
import { requireAuth, requireRole } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { updateCompanySchema } from "@/lib/validations/company";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(req);
    const { id } = await params;

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer.from("companies").select("*, jobs(*)").eq("id", id).single();
      if (error || !data) {
        throw new ApiError("NOT_FOUND", `Company '${id}' was not found.`, 404);
      }
      return successResponse(data);
    }

    return successResponse({
      id,
      name: "Stripe Inc.",
      website: "https://stripe.com",
      description: "Financial infrastructure for the internet.",
      location: "San Francisco, CA",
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
    await requireRole(req, ["ADMIN"]);
    const { id } = await params;
    const body = await req.json();
    const validated = updateCompanySchema.parse(body);

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer.from("companies").update(validated).eq("id", id).select().single();
      if (error || !data) {
        throw new ApiError("NOT_FOUND", `Company '${id}' was not found for update.`, 404);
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
    await requireRole(req, ["ADMIN"]);
    const { id } = await params;

    if (isSupabaseConfigured) {
      const { error } = await supabaseServer.from("companies").delete().eq("id", id);
      if (error) {
        throw new ApiError("NOT_FOUND", `Company '${id}' could not be deleted.`, 404);
      }
      return successResponse({ id, deleted: true });
    }

    return successResponse({ id, deleted: true, message: `Company '${id}' deleted successfully.` });
  } catch (error) {
    return handleApiError(error);
  }
}
