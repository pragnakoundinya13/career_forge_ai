import { NextRequest } from "next/server";
import { requireRole } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/error-handler";

export async function GET(req: NextRequest) {
  try {
    await requireRole(req, ["ADMIN"]);

    const metrics = {
      cohortSize: 120,
      totalPlaced: 78,
      placementRate: "65.0%",
      activeDrives: 14,
      averageSalary: "$145,000",
      topSkillGaps: [
        { skill: "Docker & Containerization", missingPercent: 42 },
        { skill: "PostgreSQL Query Optimization", missingPercent: 36 },
        { skill: "Distributed System Caching", missingPercent: 28 },
      ],
      readinessDistribution: {
        high: 52,
        medium: 48,
        needsAttention: 20,
      },
    };

    return successResponse(metrics);
  } catch (error) {
    return handleApiError(error);
  }
}
