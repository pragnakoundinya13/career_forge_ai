import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || supabaseUrl === "https://placeholder-project.supabase.co") {
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) =>
          request.cookies.set(name, value)
        );
        response = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  const cfaSessionCookie = request.cookies.get("cfa_session")?.value;
  const cfaRoleCookie = request.cookies.get("cfa_user_role")?.value;
  const isAuthenticated = Boolean(user || cfaSessionCookie === "active");

  const effectiveRole = user?.user_metadata?.role || cfaRoleCookie || (user?.email?.includes("admin") ? "ADMIN" : "STUDENT");

  const isProtectedRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/placement-terminal") ||
    pathname.startsWith("/student") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/settings");

  const isAuthRoute = pathname === "/login" || pathname === "/register";

  // 1. Unauthenticated users trying to access protected routes -> redirect to login
  if (!isAuthenticated && isProtectedRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  // 2. Authenticated users trying to access login/register -> redirect to role dashboard
  if (isAuthenticated && isAuthRoute) {
    const url = request.nextUrl.clone();
    url.pathname = effectiveRole === "ADMIN" ? "/admin" : "/dashboard";
    return NextResponse.redirect(url);
  }

  // 3. Admin Role Protection -> /admin requires ADMIN role
  if (isAuthenticated && pathname.startsWith("/admin")) {
    if (effectiveRole !== "ADMIN") {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
