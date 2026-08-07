import { NextRequest } from "next/server";
import { requireAuth, requireRole } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { updateJobSchema } from "@/lib/validations/job";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";
import { jobs as fixtureJobs } from "@/lib/fixtures/jobs";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(req);
    const { id } = await params;

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer
        .from("jobs")
        .select("*, companies(name, logo_url)")
        .eq("id", id)
        .single();

      if (error || !data) {
        // Fallback check in fixture
        const fallback = fixtureJobs.find((j) => j.id === id);
        if (fallback) return successResponse(fallback);
        throw new ApiError("NOT_FOUND", `Job placement listing '${id}' was not found.`, 404);
      }

      const formatted = {
        id: data.id,
        title: data.title,
        company: data.companies?.name || "Company",
        companyInitial: (data.companies?.name || data.title).charAt(0).toUpperCase(),
        location: data.location,
        employmentType: data.employment_type,
        salaryMin: Number(data.salary_min),
        salaryMax: Number(data.salary_max),
        postedDaysAgo: 0,
        matchScore: 94,
        skills: data.skills_required || [],
        summary: data.summary,
        responsibilities: data.responsibilities || [],
        requirements: data.requirements || [],
        benefits: data.benefits || [],
        isFeatured: data.is_featured,
      };

      return successResponse(formatted);
    }

    const job = fixtureJobs.find((j) => j.id === id);
    if (!job) {
      throw new ApiError("NOT_FOUND", `Job placement listing '${id}' was not found.`, 404);
    }

    return successResponse(job);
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
    const validatedInput = updateJobSchema.parse(body);

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer
        .from("jobs")
        .update({
          ...(validatedInput.title ? { title: validatedInput.title } : {}),
          ...(validatedInput.location ? { location: validatedInput.location } : {}),
          ...(validatedInput.employmentType ? { employment_type: validatedInput.employmentType } : {}),
          ...(validatedInput.salaryMin !== undefined ? { salary_min: validatedInput.salaryMin } : {}),
          ...(validatedInput.salaryMax !== undefined ? { salary_max: validatedInput.salaryMax } : {}),
          ...(validatedInput.skills ? { skills_required: validatedInput.skills } : {}),
          ...(validatedInput.summary ? { summary: validatedInput.summary } : {}),
        })
        .eq("id", id)
        .select()
        .single();

      if (error || !data) {
        throw new ApiError("NOT_FOUND", `Job placement listing '${id}' was not found.`, 404);
      }

      return successResponse(data);
    }

    const job = fixtureJobs.find((j) => j.id === id);
    if (!job) {
      throw new ApiError("NOT_FOUND", `Job placement listing '${id}' was not found.`, 404);
    }

    return successResponse({ ...job, ...validatedInput });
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
      const { error } = await supabaseServer.from("jobs").delete().eq("id", id);
      if (error) {
        throw new ApiError("NOT_FOUND", `Job listing '${id}' could not be deleted.`, 404);
      }
      return successResponse({ id, deleted: true });
    }

    return successResponse({ id, deleted: true, message: `Job '${id}' removed.` });
  } catch (error) {
    return handleApiError(error);
  }
}
