import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/api/guards";
import { successResponse } from "@/lib/api/response";
import { handleApiError, ApiError } from "@/lib/api/error-handler";
import { createResumeSchema } from "@/lib/validations/resume";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";

interface MockResume {
  id: string;
  userId?: string;
  title: string;
  fileUrl?: string;
  atsScore: number;
  parsedKeywords: string[];
  missingKeywords: string[];
  isPrimary: boolean;
  created_at: string;
}

const mockResumes: MockResume[] = [
  {
    id: "res-1",
    title: "Jane_Doe_FullStack_Resume_2026.pdf",
    fileUrl: "https://careerforge.ai/docs/resumes/jane_doe_2026.pdf",
    atsScore: 92,
    parsedKeywords: ["React", "TypeScript", "Next.js", "Node.js", "TailwindCSS"],
    missingKeywords: ["Docker", "Redis"],
    isPrimary: true,
    created_at: new Date().toISOString(),
  },
];

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer
        .from("resumes")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        throw new ApiError("INTERNAL_ERROR", error.message, 500);
      }

      return successResponse(data);
    }

    return successResponse(mockResumes);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = createResumeSchema.parse(body);

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseServer
        .from("resumes")
        .insert([{ ...validated, user_id: user.id }])
        .select()
        .single();

      if (error) {
        throw new ApiError("INTERNAL_ERROR", error.message, 500);
      }

      return successResponse(data, undefined, 201);
    }

    const newResume = {
      id: `res-${Date.now()}`,
      userId: user.id,
      ...validated,
      created_at: new Date().toISOString(),
    };
    mockResumes.unshift(newResume);

    return successResponse(newResume, undefined, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
