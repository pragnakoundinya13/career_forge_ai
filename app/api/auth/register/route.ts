import { NextRequest } from "next/server";
import { candidateRegisterSchema } from "@/lib/validations/auth";
import { successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/error-handler";
import { isSupabaseConfigured, supabaseServer } from "@/lib/api/supabase-server";

export async function POST(req: NextRequest) {
  const requestUrl = req.url;
  const method = req.method;

  try {
    const body = await req.json();
    console.log("[POST /api/auth/register Request Received]:", {
      url: requestUrl,
      method,
      headers: Object.fromEntries(req.headers.entries()),
      body: { ...body, password: "[REDACTED]" },
    });

    const validated = candidateRegisterSchema.parse(body);

    const isPremiumChoice = body.selectedPlan === "premium" || body.plan === "premium";
    const userId = `usr-${Date.now()}`;

    let createdUser = {
      id: userId,
      email: validated.email,
      name: validated.fullName,
      college: validated.college,
      role: "STUDENT" as const,
      isPremium: isPremiumChoice,
      plan: isPremiumChoice ? "premium" : "free",
      subscriptionStatus: isPremiumChoice ? "active" : "inactive",
      paymentStatus: isPremiumChoice ? "paid" : "unpaid",
      createdAt: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data: authData, error: authError } = await supabaseServer.auth.signUp({
          email: validated.email,
          password: validated.password,
          options: {
            data: {
              full_name: validated.fullName,
              college: validated.college,
              university: validated.college,
              role: "STUDENT",
              is_premium: isPremiumChoice,
              plan: isPremiumChoice ? "premium" : "free",
            },
          },
        });

        if (authError) {
          console.warn("[POST /api/auth/register Supabase Warning]:", authError.message);
        } else if (authData.user) {
          createdUser.id = authData.user.id;
        }

        // Try inserting into profiles table
        await supabaseServer.from("profiles").upsert({
          id: createdUser.id,
          email: createdUser.email,
          full_name: createdUser.name,
          college: createdUser.college,
          role: createdUser.role,
          is_premium: createdUser.isPremium,
          updated_at: new Date().toISOString(),
        });
      } catch (dbErr: any) {
        console.warn("[POST /api/auth/register DB Operation Warning]:", dbErr?.message || dbErr);
      }
    }

    const response = successResponse({
      user: createdUser,
      message: "Candidate account registered successfully.",
    });

    response.cookies.set("cfa_session", "active", {
      path: "/",
      httpOnly: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    });
    response.cookies.set("cfa_user_role", createdUser.role, {
      path: "/",
      httpOnly: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    });

    console.log("[POST /api/auth/register Response Status]: 200 OK");
    console.log("[POST /api/auth/register Response Body]:", {
      success: true,
      user: { id: createdUser.id, email: createdUser.email, name: createdUser.name },
    });

    return response;
  } catch (error) {
    console.error("[POST /api/auth/register Exception]:", error);
    return handleApiError(error);
  }
}
