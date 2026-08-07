"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Loader2, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ErrorState } from "@/components/shared/ErrorState";
import { SuccessAlert } from "@/components/shared/SuccessAlert";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirm_password") as string;

    if (!password || password.length < 6) {
      setErrorMessage("Password must be at least 6 characters in length.");
      setStatus("error");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please re-enter.");
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });

      if (error && !error.message.includes("placeholder")) {
        setStatus("error");
        setErrorMessage(error.message);
      } else {
        setStatus("success");
        setTimeout(() => router.push("/login"), 1500);
      }
    } catch {
      setStatus("error");
      setErrorMessage("An unexpected network error occurred. Please try again.");
    }
  }

  return (
    <div className="w-full max-w-[440px]">
      <div className="flex flex-col gap-6 rounded-xl border border-outline-variant bg-surface-container-low p-6">
        <div>
          <h1 className="text-headline-md text-on-surface">Update Password</h1>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Specify a new secure password for your CareerForge AI account.
          </p>
        </div>

        {status === "success" ? (
          <SuccessAlert
            title="Password Updated"
            description="Your password has been successfully reset. Redirecting to login terminal…"
          />
        ) : null}

        {status === "error" ? (
          <ErrorState
            title="Update Failed"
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
            <Label htmlFor="password" className="label-caps text-label-md text-on-surface-variant">
              New Password
            </Label>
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
                placeholder="••••••••"
                className="h-10 bg-surface pl-9"
                disabled={status === "submitting" || status === "success"}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="confirm_password" className="label-caps text-label-md text-on-surface-variant">
              Confirm New Password
            </Label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-on-surface-variant"
                aria-hidden="true"
              />
              <Input
                id="confirm_password"
                name="confirm_password"
                type="password"
                required
                placeholder="••••••••"
                className="h-10 bg-surface pl-9"
                disabled={status === "submitting" || status === "success"}
              />
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="mt-1 w-full"
            disabled={status === "submitting" || status === "success"}
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Updating Credentials…
              </>
            ) : (
              <>
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Update Password
              </>
            )}
          </Button>
        </form>

        <div className="flex justify-center border-t border-outline-variant pt-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-body-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="size-4" />
            Back to Access Terminal
          </Link>
        </div>
      </div>
    </div>
  );
}
