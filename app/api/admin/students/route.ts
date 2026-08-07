import { NextRequest } from "next/server";
import { requireRole } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/error-handler";
import { adminStudents } from "@/lib/fixtures/admin";

export async function GET(req: NextRequest) {
  try {
    await requireRole(req, ["ADMIN"]);

    const url = new URL(req.url);
    const status = url.searchParams.get("status");

    const filtered = status
      ? adminStudents.filter((s) => s.status.toLowerCase() === status.toLowerCase())
      : adminStudents;

    return successResponse(filtered, {
      total: filtered.length,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
