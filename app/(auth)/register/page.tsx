"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  ArrowRight,
  Lock,
  CreditCard,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  QrCode,
  DollarSign,
  User,
  Mail,
  Building,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { usePlacementContext } from "@/lib/context/PlacementContext";
import { useAuth } from "@/lib/auth/AuthContext";
import { candidateRegisterSchema } from "@/lib/validations/auth";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();
  const { completePayment } = usePlacementContext();
  const { refreshUser } = useAuth();

  const [selectedPlan, setSelectedPlan] = useState<"free" | "premium">("free");
  const [step, setStep] = useState<"plan" | "checkout" | "auth">("plan");

  // Auth Inputs
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [college, setCollege] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    college?: string;
  }>({});
  const [loading, setLoading] = useState(false);

  // Pre-Auth Checkout Inputs
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | "upi" | "applepay">("card");
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paidTxnId, setPaidTxnId] = useState<string | null>(null);

  function handleSelectPlan(plan: "free" | "premium") {
    setSelectedPlan(plan);
    if (plan === "free") {
      if (typeof window !== "undefined") {
        localStorage.removeItem("cfa_is_premium");
      }
      setStep("auth");
    } else {
      setStep("checkout");
    }
  }

  function handlePreAuthPayment(e: React.FormEvent) {
    e.preventDefault();
    setPaymentProcessing(true);
    const txn = `TXN-${Math.floor(100000 + Math.random() * 900000)}`;

    setTimeout(() => {
      setPaymentProcessing(false);
      setPaidTxnId(txn);
      if (typeof window !== "undefined") {
        localStorage.setItem("cfa_is_premium", "true");
      }
      completePayment(
        paymentMethod === "card"
          ? "Credit Card (Visa)"
          : paymentMethod === "paypal"
            ? "PayPal"
            : paymentMethod === "upi"
              ? "UPI / NetBanking"
              : "Apple Pay"
      );
      setStep("auth");
    }, 2000);
  }

  async function handleRegisterAccount(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setFieldErrors({});

    // 1. Frontend Zod Validation & Trim
    const validation = candidateRegisterSchema.safeParse({
      fullName,
      email,
      password,
      college,
    });

    if (!validation.success) {
      const issues = validation.error.flatten().fieldErrors;
      setFieldErrors({
        fullName: issues.fullName?.[0],
        email: issues.email?.[0],
        password: issues.password?.[0],
        college: issues.college?.[0],
      });
      return;
    }

    setLoading(true);

    try {
      const isPremiumChoice = selectedPlan === "premium";

      if (typeof window !== "undefined" && isPremiumChoice) {
        localStorage.setItem("cfa_is_premium", "true");
      }

      console.log("[POST /api/auth/register Call]: Submitting registration request...");

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: validation.data.fullName,
          email: validation.data.email,
          password: validation.data.password,
          college: validation.data.college,
          selectedPlan,
          plan: isPremiumChoice ? "premium" : "free",
        }),
      });

      const json = await res.json();
      console.log("[POST /api/auth/register Response]:", json);

      if (res.ok && json.success && json.data?.user) {
        const userObj = json.data.user;
        if (typeof window !== "undefined") {
          localStorage.setItem(
            "cfa_local_user",
            JSON.stringify({
              id: userObj.id,
              name: userObj.name,
              email: userObj.email,
              college: userObj.college,
              role: userObj.role || "STUDENT",
              isPremium: userObj.isPremium,
              plan: userObj.plan,
              createdAt: userObj.createdAt,
            })
          );
          document.cookie = "cfa_session=active; path=/; max-age=604800";
          document.cookie = `cfa_user_role=${userObj.role || "STUDENT"}; path=/; max-age=604800`;
        }

        await refreshUser();
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 300);
      } else {
        const errMsg = json.error?.message || json.message || "Registration failed. Please check details.";
        setAuthError(errMsg);
      }
    } catch (err: any) {
      console.error("[Registration Exception]:", err);
      setAuthError("Server unavailable: Unable to reach backend registration service.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-background">
      <div className="w-full max-w-xl flex-col rounded-xl border border-outline-variant bg-surface-container-high p-8 space-y-6 shadow-xl">
        {/* Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2">
            <Sparkles className="size-6" />
          </div>
          <h1 className="text-headline-md font-bold text-on-surface">Join CareerForge AI</h1>
          <p className="text-body-sm text-on-surface-variant">
            {step === "plan" && "Step 1: Select your Placement Membership Plan"}
            {step === "checkout" && "Step 2: Complete $19 Payment BEFORE Registration"}
            {step === "auth" && `Step ${selectedPlan === "premium" ? "3" : "2"}: Create Your Candidate Account`}
          </p>
        </div>

        {/* Step 1: Plan Selection */}
        {step === "plan" && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Free Plan Box */}
              <div
                onClick={() => handleSelectPlan("free")}
                className="flex flex-col justify-between rounded-xl border border-outline-variant bg-surface p-5 cursor-pointer hover:border-primary/60 transition-all space-y-3"
              >
                <div>
                  <span className="text-label-sm font-bold text-on-surface-variant uppercase">Standard</span>
                  <h3 className="text-headline-sm font-bold text-on-surface mt-1">Free Candidate</h3>
                  <p className="text-headline-md font-extrabold text-on-surface mt-2">$0.00</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-on-surface-variant">
                    <li>✓ Basic Job Applications</li>
                    <li>✓ Standard Placement Dashboard</li>
                    <li>✓ Basic AI Recommendations</li>
                  </ul>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Select Free Plan
                </Button>
              </div>

              {/* Premium Plan Box */}
              <div
                onClick={() => handleSelectPlan("premium")}
                className="flex flex-col justify-between rounded-xl border border-primary bg-primary/10 p-5 cursor-pointer hover:border-primary transition-all space-y-3 relative overflow-hidden"
              >
                <div className="absolute top-2 right-2 rounded bg-primary text-on-primary text-[10px] font-bold px-2 py-0.5 uppercase">
                  Best Value
                </div>
                <div>
                  <span className="text-label-sm font-bold text-primary uppercase">Transparent Pass</span>
                  <h3 className="text-headline-sm font-bold text-on-surface mt-1">✨ Premium Pass</h3>
                  <p className="text-headline-md font-extrabold text-primary mt-2">$19.00 <span className="text-xs font-normal text-on-surface-variant">One-Time</span></p>
                  <ul className="mt-3 space-y-1.5 text-xs text-on-surface">
                    <li>✓ 1-to-1 Mentor Guidance Sessions</li>
                    <li>✓ Live 24/7 Doubt Clearing</li>
                    <li>✓ Priority Recruiter Visibility</li>
                    <li>✓ Resume ATS Booster</li>
                  </ul>
                </div>
                <Button className="w-full mt-4 font-bold">
                  Pay $19 & Register First
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Pre-Auth $19 Checkout (Payment FIRST for Premium) */}
        {step === "checkout" && (
          <div className="space-y-4 animate-in fade-in">
            <div className="rounded-xl border border-primary/30 bg-primary/10 p-4 space-y-1 text-body-sm text-on-surface">
              <div className="flex justify-between items-center font-bold">
                <span>Transparent Candidate Pass ($19.00 USD)</span>
                <span className="text-emerald-400">$19.00</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Payment verification required BEFORE creating your premium candidate account.
              </p>
            </div>

            {/* Payment Method Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: "card", label: "Credit Card", icon: CreditCard },
                { id: "paypal", label: "PayPal", icon: ShieldCheck },
                { id: "upi", label: "UPI / Net", icon: QrCode },
                { id: "applepay", label: "Apple Pay", icon: DollarSign },
              ].map((tab) => {
                const IconComp = tab.icon;
                const isSelected = paymentMethod === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPaymentMethod(tab.id as any)}
                    className={cn(
                      "flex flex-col items-center gap-1 rounded-lg border p-2.5 text-xs font-semibold transition-all",
                      isSelected
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-outline-variant bg-surface text-on-surface-variant"
                    )}
                  >
                    <IconComp className="size-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handlePreAuthPayment} className="space-y-3">
              <div className="flex flex-col gap-1">
                <Label className="label-caps text-label-md text-on-surface-variant">Cardholder / Name</Label>
                <Input defaultValue="Pragna Candidate" required className="bg-surface h-9" />
              </div>
              <div className="flex flex-col gap-1">
                <Label className="label-caps text-label-md text-on-surface-variant">Card Number / VPA</Label>
                <Input defaultValue="4242 •••• •••• 4242" required className="bg-surface h-9 font-mono" />
              </div>

              <Button type="submit" disabled={paymentProcessing} className="w-full h-11 font-bold mt-2">
                {paymentProcessing ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Authorizing Gateway Payment…
                  </>
                ) : (
                  <>
                    <Lock className="size-4" />
                    Pay $19.00 & Proceed to Account Creation
                  </>
                )}
              </Button>
            </form>
          </div>
        )}

        {/* Step 3 / 2: Account Registration Form */}
        {step === "auth" && (
          <form onSubmit={handleRegisterAccount} className="space-y-4 animate-in fade-in">
            {paidTxnId && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="size-4" />
                <span>Payment Authorized! Ref: {paidTxnId}. Creating Premium Account.</span>
              </div>
            )}

            {authError && (
              <div className="rounded-lg bg-rose-500/10 p-3 text-xs font-bold text-rose-400 border border-rose-500/20">
                {authError}
              </div>
            )}

            <div className="flex flex-col gap-1">
              <Label className="label-caps text-label-md text-on-surface-variant">Full Name</Label>
              <Input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Alex Rivera"
                required
                className="bg-surface"
              />
              {fieldErrors.fullName && (
                <span className="text-xs text-rose-400 font-medium">{fieldErrors.fullName}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Label className="label-caps text-label-md text-on-surface-variant">Email Address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@university.edu"
                required
                className="bg-surface"
              />
              {fieldErrors.email && (
                <span className="text-xs text-rose-400 font-medium">{fieldErrors.email}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Label className="label-caps text-label-md text-on-surface-variant">Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="bg-surface"
              />
              {fieldErrors.password && (
                <span className="text-xs text-rose-400 font-medium">{fieldErrors.password}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Label className="label-caps text-label-md text-on-surface-variant">College / University</Label>
              <Input
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="e.g. Stanford University / IIT Hyderabad"
                required
                className="bg-surface"
              />
              {fieldErrors.college && (
                <span className="text-xs text-rose-400 font-medium">{fieldErrors.college}</span>
              )}
            </div>

            <Button type="submit" disabled={loading} className="w-full h-11 font-bold">
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Creating Account…
                </>
              ) : (
                <>
                  Create Account & Access Platform
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>

            <div className="text-center text-xs text-on-surface-variant">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-bold hover:underline">
                Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
