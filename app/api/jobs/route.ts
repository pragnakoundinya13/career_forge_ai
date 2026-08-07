import { NextRequest } from "next/server";
import { requireAuth, requireRole } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { listJobsQuerySchema, createJobSchema } from "@/lib/validations/job";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";
import { jobs as fixtureJobs } from "@/lib/fixtures/jobs";

export async function GET(req: NextRequest) {
  try {
    await requireAuth(req);

    const url = new URL(req.url);
    const rawParams = Object.fromEntries(url.searchParams.entries());
    const query = listJobsQuerySchema.parse(rawParams);

    if (isSupabaseConfigured) {
      let dbQuery = supabaseServer
        .from("jobs")
        .select("*, companies(name, logo_url)", { count: "exact" })
        .eq("is_active", true);

      if (query.query) {
        dbQuery = dbQuery.or(`title.ilike.%${query.query}%,summary.ilike.%${query.query}%`);
      }
      if (query.location && query.location !== "All Locations") {
        dbQuery = dbQuery.ilike("location", `%${query.location}%`);
      }
      if (query.employmentType) {
        dbQuery = dbQuery.eq("employment_type", query.employmentType);
      }
      if (query.salaryMin > 0) {
        dbQuery = dbQuery.gte("salary_max", query.salaryMin);
      }

      const from = (query.page - 1) * query.limit;
      const to = from + query.limit - 1;

      const { data, count, error } = await dbQuery
        .range(from, to)
        .order("created_at", { ascending: false });

      if (error) {
        throw new ApiError("INTERNAL_ERROR", error.message, 500);
      }

      const formatted = (data || []).map((row: any) => ({
        id: row.id,
        title: row.title,
        company: row.companies?.name || "Company",
        companyInitial: (row.companies?.name || row.title).charAt(0).toUpperCase(),
        location: row.location,
        employmentType: row.employment_type,
        salaryMin: Number(row.salary_min),
        salaryMax: Number(row.salary_max),
        postedDaysAgo: 0,
        matchScore: 92,
        skills: row.skills_required || [],
        summary: row.summary,
        responsibilities: row.responsibilities || [],
        requirements: row.requirements || [],
        benefits: row.benefits || [],
        isFeatured: row.is_featured,
      }));

      return successResponse(formatted, {
        page: query.page,
        limit: query.limit,
        total: count || formatted.length,
      });
    }

    // In-memory fallback
    const filtered = fixtureJobs.filter((job) => {
      const q = query.query.toLowerCase();
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q));

      const matchesLocation =
        query.location === "All Locations" || job.location.includes(query.location);

      const matchesType =
        !query.employmentType || job.employmentType === query.employmentType;

      const matchesSalary = job.salaryMax >= query.salaryMin;

      return matchesQuery && matchesLocation && matchesType && matchesSalary;
    });

    const startIndex = (query.page - 1) * query.limit;
    const paginated = filtered.slice(startIndex, startIndex + query.limit);

    return successResponse(paginated, {
      page: query.page,
      limit: query.limit,
      total: filtered.length,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const adminUser = await requireRole(req, ["ADMIN"]);
    const body = await req.json();
    const validatedInput = createJobSchema.parse(body);

    if (isSupabaseConfigured) {
      // Find or create company
      let companyId: string;
      const { data: comp } = await supabaseServer
        .from("companies")
        .select("id")
        .eq("name", validatedInput.company)
        .single();

      if (comp) {
        companyId = comp.id;
      } else {
        const { data: newComp, error: compErr } = await supabaseServer
          .from("companies")
          .insert([{ name: validatedInput.company, location: validatedInput.location }])
          .select("id")
          .single();
        if (compErr) throw new ApiError("INTERNAL_ERROR", compErr.message, 500);
        companyId = newComp.id;
      }

      const { data, error } = await supabaseServer
        .from("jobs")
        .insert([
          {
            company_id: companyId,
            created_by: adminUser.id,
            title: validatedInput.title,
            location: validatedInput.location,
            employment_type: validatedInput.employmentType,
            salary_min: validatedInput.salaryMin,
            salary_max: validatedInput.salaryMax,
            skills_required: validatedInput.skills,
            summary: validatedInput.summary,
            responsibilities: validatedInput.responsibilities,
            requirements: validatedInput.requirements,
            benefits: validatedInput.benefits || [],
            is_featured: validatedInput.isFeatured || false,
          },
        ])
        .select()
        .single();

      if (error) {
        throw new ApiError("INTERNAL_ERROR", error.message, 500);
      }

      return successResponse(data, undefined, 201);
    }

    const newJob = {
      id: `job-${Date.now()}`,
      companyInitial: validatedInput.company.charAt(0).toUpperCase(),
      postedDaysAgo: 0,
      matchScore: 90,
      ...validatedInput,
      created: new Date().toISOString(),
      createdBy: adminUser.id,
    };

    return successResponse(newJob, undefined, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
