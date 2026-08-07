"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ErrorState } from "@/components/shared/ErrorState";
import { SuccessAlert } from "@/components/shared/SuccessAlert";
import { loginSchema } from "@/lib/validations/auth";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth/AuthContext";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const explicitNext = searchParams.get("next");
  const { refreshUser } = useAuth();

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const rawEmail = formData.get("email") as string;
    const rawPassword = formData.get("password") as string;

    // 1. Zod Form Validation
    const validation = loginSchema.safeParse({ email: rawEmail, password: rawPassword });
    if (!validation.success) {
      const issues = validation.error.flatten().fieldErrors;
      setFieldErrors({
        email: issues.email?.[0],
        password: issues.password?.[0],
      });
      return;
    }

    setStatus("submitting");

    try {
      console.log("[POST /api/auth/login Call]: Submitting authentication request...");

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: validation.data.email,
          password: validation.data.password,
        }),
      });

      const json = await res.json();
      console.log("[POST /api/auth/login Response]:", json);

      if (res.ok && json.success && json.data?.user) {
        const userObj = json.data.user;
        if (typeof window !== "undefined") {
          localStorage.setItem(
            "cfa_local_user",
            JSON.stringify({
              id: userObj.id,
              name: userObj.name,
              email: userObj.email,
              college: userObj.college || "University",
              role: userObj.role || "STUDENT",
              isPremium: userObj.isPremium,
              plan: userObj.plan || "premium",
            })
          );
          document.cookie = "cfa_session=active; path=/; max-age=604800";
          document.cookie = `cfa_user_role=${userObj.role || "STUDENT"}; path=/; max-age=604800`;
        }

        await refreshUser();
        setStatus("success");
        const isDemoAdmin = userObj.role === "ADMIN" || validation.data.email.includes("admin") || validation.data.email.includes("company");
        const targetPath = explicitNext || (isDemoAdmin ? "/admin" : "/dashboard");

        console.log("[Login Success Redirecting to]:", targetPath);
        setTimeout(() => {
          window.location.href = targetPath;
        }, 300);
      } else {
        setStatus("error");
        setErrorMessage(json.error?.message || json.message || "Invalid email address or password.");
      }
    } catch (err: any) {
      console.error("[Login Exception]:", err);
      setStatus("error");
      setErrorMessage("Server unavailable: Unable to connect to backend authentication service.");
    }
  }

  return (
    <div className="w-full max-w-[440px]">
      <div className="flex flex-col gap-6 rounded-xl border border-outline-variant bg-surface-container-low p-6">
        <div>
          <h1 className="text-headline-md text-on-surface">Access Terminal</h1>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Sign in with your institutional credentials.
          </p>
        </div>

        {status === "success" ? (
          <SuccessAlert
            title="Authentication successful"
            description="Redirecting to your placement terminal…"
          />
        ) : null}

        {status === "error" ? (
          <ErrorState
            title="Sign-in failed"
            description={errorMessage}
            action={
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setStatus("idle")}
              >
                Try again
              </Button>
            }
          />
        ) : null}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email" className="label-caps text-label-md text-on-surface-variant">
              University Email
            </Label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-on-surface-variant"
                aria-hidden="true"
              />
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="student@careerforge.ai"
                className="h-10 bg-surface pl-9"
                disabled={status === "submitting"}
              />
            </div>
            {fieldErrors.email && (
              <span className="text-label-sm text-destructive">{fieldErrors.email}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="label-caps text-label-md text-on-surface-variant">
                Password
              </Label>
              <Link
                href="/forgot-password"
                className="text-label-sm text-primary transition-colors hover:text-primary-fixed"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-on-surface-variant"
                aria-hidden="true"
              />
              <Input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="h-10 bg-surface pl-9"
                disabled={status === "submitting"}
              />
            </div>
            {fieldErrors.password && (
              <span className="text-label-sm text-destructive">{fieldErrors.password}</span>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="mt-1 w-full"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Authenticating…
              </>
            ) : (
              <>
                Authenticate
                <ArrowRight className="size-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </form>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-outline-variant" />
          <span className="label-caps text-label-sm text-on-surface-variant">Or</span>
          <div className="h-px flex-1 bg-outline-variant" />
        </div>

        <Button
          type="button"
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => {
            setStatus("error");
            setErrorMessage("Institutional SAML Single Sign-On is managed by your university identity provider. Please use your university email address above to sign in.");
          }}
        >
          <ShieldCheck className="size-4" aria-hidden="true" />
          Sign in with SSO
        </Button>

        <p className="text-center text-body-sm text-on-surface-variant">
          New to CareerForge?{" "}
          <Link href="/register" className="font-medium text-primary hover:text-primary-fixed">
            Create an account
          </Link>
        </p>
      </div>
      <p className="mt-4 text-center text-body-sm text-on-surface-variant">
        Secure SSL connection established.
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="text-center text-body-sm text-on-surface-variant">Loading login terminal...</div>}>
      <LoginForm />
    </Suspense>
  );
}
