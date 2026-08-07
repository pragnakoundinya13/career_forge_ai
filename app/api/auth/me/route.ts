import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/error-handler";

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    return successResponse({
      user,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
