import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { errorResponse } from "./response";

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 400,
    public details?: any[]
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function handleApiError(error: unknown): NextResponse {
  console.error("[API Error]", error);

  if (error instanceof ApiError) {
    return errorResponse(error.code, error.message, error.statusCode, error.details);
  }

  if (error instanceof ZodError) {
    const details = error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    return errorResponse(
      "VALIDATION_ERROR",
      "Invalid request parameters or payload.",
      400,
      details
    );
  }

  const message = error instanceof Error ? error.message : "An unexpected server error occurred.";
  return errorResponse("INTERNAL_ERROR", message, 500);
}
