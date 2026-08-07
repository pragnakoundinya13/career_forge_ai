import { NextRequest } from "next/server";
import { requireAuth, requireRole } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { listCompaniesQuerySchema, createCompanySchema } from "@/lib/validations/company";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";

interface MockCompany {
  id: string;
  name: string;
  logoUrl?: string;
  website?: string;
  description: string;
  location: string;
  created_at: string;
}

// Mock memory fallback store for demo environment
const mockCompanies: MockCompany[] = [
  {
    id: "comp-1",
    name: "Stripe Inc.",
    logoUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100",
    website: "https://stripe.com",
    description: "Financial infrastructure for the internet.",
    location: "San Francisco, CA",
    created_at: new Date().toISOString(),
  },
  {
    id: "comp-2",
    name: "Vercel Inc.",
    logoUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100",
    website: "https://vercel.com",
    description: "Frontend cloud platform for Next.js and web applications.",
    location: "Remote",
    created_at: new Date().toISOString(),
  },
];

export async function GET(req: NextRequest) {
  try {
    await requireAuth(req);

    const url = new URL(req.url);
    const rawParams = Object.fromEntries(url.searchParams.entries());
    const query = listCompaniesQuerySchema.parse(rawParams);

    if (isSupabaseConfigured) {
      let dbQuery = supabaseServer.from("companies").select("*", { count: "exact" });

      if (query.query) {
        dbQuery = dbQuery.ilike("name", `%${query.query}%`);
      }
      if (query.location && query.location !== "All") {
        dbQuery = dbQuery.ilike("location", `%${query.location}%`);
      }

      const from = (query.page - 1) * query.limit;
      const to = from + query.limit - 1;

      const { data, count, error } = await dbQuery.range(from, to).order("created_at", { ascending: false });

      if (error) {
        throw new ApiError("INTERNAL_ERROR", error.message, 500);
      }

      return successResponse(data, {
        page: query.page,
        limit: query.limit,
        total: count || 0,
      });
    }

    // In-memory fallback
    const filtered = mockCompanies.filter((c) => {
      const q = query.query.toLowerCase();
      const matchesName = !q || c.name.toLowerCase().includes(q);
      const matchesLoc = query.location === "All" || c.location.toLowerCase().includes(query.location.toLowerCase());
      return matchesName && matchesLoc;
    });

    const start = (query.page - 1) * query.limit;
    const paginated = filtered.slice(start, start + query.limit);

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
    await requireRole(req, ["ADMIN"]);
    const body = await req.json();
    const validated = createCompanySchema.parse(body);

    if (isSupabaseConfigured) {
      // Check duplicate company name
      const { data: existing } = await supabaseServer.from("companies").select("id").eq("name", validated.name).single();
      if (existing) {
        throw new ApiError("CONFLICT", `Company with name '${validated.name}' already exists.`, 409);
      }

      const { data, error } = await supabaseServer.from("companies").insert([validated]).select().single();
      if (error) {
        throw new ApiError("INTERNAL_ERROR", error.message, 500);
      }
      return successResponse(data, undefined, 201);
    }

    // Fallback duplicate check
    const duplicate = mockCompanies.find((c) => c.name.toLowerCase() === validated.name.toLowerCase());
    if (duplicate) {
      throw new ApiError("CONFLICT", `Company with name '${validated.name}' already exists.`, 409);
    }

    const newCompany = {
      id: `comp-${Date.now()}`,
      ...validated,
      created_at: new Date().toISOString(),
    };
    mockCompanies.unshift(newCompany);

    return successResponse(newCompany, undefined, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
