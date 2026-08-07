"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Loader2,
  Sparkles,
  ArrowRight,
  Download,
  Building,
  QrCode,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePlacementContext } from "@/lib/context/PlacementContext";
import { SuccessAlert } from "@/components/shared/SuccessAlert";
import { cn } from "@/lib/utils";

export function CheckoutPage() {
  const { completePayment, isPremium } = usePlacementContext();
  const [method, setMethod] = useState<"card" | "paypal" | "upi" | "applepay">("card");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [txnId, setTxnId] = useState("");

  // Form Fields
  const [cardName, setCardName] = useState("Pragna Candidate");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvc, setCvc] = useState("888");
  const [termsAccepted, setTermsAccepted] = useState(true);

  function handlePay(e: React.FormEvent) {
    e.preventDefault();
    if (!termsAccepted) return;

    setProcessing(true);
    const generatedTxn = `TXN-${Math.floor(100000 + Math.random() * 900000)}`;

    setTimeout(() => {
      setProcessing(false);
      setTxnId(generatedTxn);
      setSuccess(true);
      completePayment(
        method === "card"
          ? "Credit Card (Visa)"
          : method === "paypal"
            ? "PayPal"
            : method === "upi"
              ? "UPI / NetBanking"
              : "Apple Pay"
      );
    }, 2000);
  }

  function handleDownloadInvoice() {
    const invoiceText =
      `CareerForge AI - Payment Receipt & Official Invoice\n` +
      `-----------------------------------------------------\n` +
      `Transaction ID: ${txnId || "TXN-894201"}\n` +
      `Date: ${new Date().toLocaleDateString()}\n` +
      `Item: Transparent Candidate Lifetime Pass ($19 One-Time)\n` +
      `Subtotal: $19.00 USD\n` +
      `Taxes & Fees: $0.00 (No Hidden Charges)\n` +
      `Total Paid: $19.00 USD\n` +
      `Payment Method: ${method.toUpperCase()}\n` +
      `Status: SUCCESS / PAID IN FULL\n`;

    const blob = new Blob([invoiceText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${txnId || "receipt"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (success || isPremium) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-xl border border-emerald-500/40 bg-surface-container p-8 text-center space-y-5 animate-in fade-in">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
          <CheckCircle2 className="size-10" />
        </div>

        <div>
          <span className="text-label-sm font-bold text-emerald-400 uppercase">Payment Verified & Completed</span>
          <h1 className="text-headline-md font-bold text-on-surface mt-1">✨ Premium Placement Active</h1>
          <p className="mt-1.5 text-body-sm text-on-surface-variant max-w-md">
            Thank you for unlocking <strong>CareerForge AI Lifetime Access</strong> ($19.00 USD). Your candidate profile has been upgraded to Priority Recruiter Status.
          </p>
        </div>

        <div className="w-full rounded-lg border border-outline-variant bg-surface p-4 text-left space-y-2 text-body-sm text-on-surface-variant">
          <div className="flex justify-between">
            <span>Transaction Reference:</span>
            <strong className="text-on-surface font-mono">{txnId || "TXN-894201"}</strong>
          </div>
          <div className="flex justify-between">
            <span>Amount Paid:</span>
            <strong className="text-emerald-400 font-bold">$19.00 USD (One-Time)</strong>
          </div>
          <div className="flex justify-between">
            <span>Billing Period:</span>
            <strong className="text-on-surface">Lifetime Pass (No Recurring Fees)</strong>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 w-full pt-2">
          <Button variant="outline" onClick={handleDownloadInvoice} className="flex-1">
            <Download className="size-4" />
            Download Receipt PDF
          </Button>
          <Button render={<Link href="/dashboard" />} className="flex-1">
            Go to Dashboard
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <CreditCard className="size-5" />
          </div>
          <h1 className="text-headline-md text-on-surface">Transparent Candidate Checkout</h1>
        </div>
        <p className="mt-1 text-body-sm text-on-surface-variant">
          $19 One-Time Fee • Lifetime Access to Premium Placement Tools • No Subscriptions
        </p>
      </div>

      {/* Main Grid: Order Summary & Checkout Form */}
      <div className="grid gap-6 md:grid-cols-12">
        {/* Order Summary */}
        <aside className="md:col-span-5 flex flex-col gap-4">
          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-5 space-y-4 shadow-sm">
            <h2 className="text-label-lg font-bold text-on-surface border-b border-outline-variant/60 pb-3">
              Order Summary
            </h2>

            <div className="space-y-3 text-body-sm">
              <div className="flex justify-between font-bold text-on-surface">
                <span>Transparent Candidate Pass</span>
                <span className="text-primary">$19.00</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Includes AI Career Coach, Resume ATS Booster, Priority Recruiter Visibility, and Direct Placement Applications.
              </p>

              <div className="border-t border-outline-variant/60 pt-3 space-y-1.5 text-xs text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>$19.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Subscription / Hidden Fees</span>
                  <span className="text-emerald-400 font-bold">$0.00</span>
                </div>
                <div className="flex justify-between text-body-md font-extrabold text-on-surface pt-2 border-t border-outline-variant/60">
                  <span>Total Amount Due</span>
                  <span className="text-primary text-headline-sm font-extrabold">$19.00 USD</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-primary/30 bg-primary/10 p-3.5 space-y-2 text-xs text-on-surface-variant">
              <span className="font-bold text-primary flex items-center gap-1">
                <ShieldCheck className="size-4" /> 256-Bit SSL Encrypted & Guaranteed
              </span>
              <p>Your payment is backed by industry-standard encryption. No recurring charges will ever be made.</p>
            </div>
          </div>
        </aside>

        {/* Checkout Payment Method & Form */}
        <main className="md:col-span-7 flex flex-col rounded-xl border border-outline-variant bg-surface-container p-6 space-y-5">
          <h2 className="text-label-lg font-bold text-on-surface">Select Payment Method</h2>

          {/* Payment Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: "card", label: "Credit Card", icon: CreditCard },
              { id: "paypal", label: "PayPal", icon: ShieldCheck },
              { id: "upi", label: "UPI / Net", icon: QrCode },
              { id: "applepay", label: "Apple Pay", icon: DollarSign },
            ].map((tab) => {
              const IconComp = tab.icon;
              const isSelected = method === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMethod(tab.id as any)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-lg border p-3 text-xs font-semibold transition-all",
                    isSelected
                      ? "border-primary bg-primary/10 text-primary shadow-sm"
                      : "border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface"
                  )}
                >
                  <IconComp className="size-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <form onSubmit={handlePay} className="space-y-4 pt-2">
            {method === "card" && (
              <div className="space-y-3">
                <div className="flex flex-col gap-1.5">
                  <Label className="label-caps text-label-md text-on-surface-variant">Cardholder Full Name</Label>
                  <Input
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    className="bg-surface"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label className="label-caps text-label-md text-on-surface-variant">Card Number</Label>
                  <Input
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    className="bg-surface font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label className="label-caps text-label-md text-on-surface-variant">Expiration</Label>
                    <Input
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM/YY"
                      required
                      className="bg-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="label-caps text-label-md text-on-surface-variant">CVC Code</Label>
                    <Input
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      placeholder="3 digits"
                      required
                      className="bg-surface"
                    />
                  </div>
                </div>
              </div>
            )}

            {method === "upi" && (
              <div className="rounded-lg border border-outline-variant bg-surface p-4 text-body-sm text-on-surface-variant space-y-2">
                <Label className="label-caps text-label-md text-on-surface-variant">Virtual Payment Address (VPA / UPI ID)</Label>
                <Input placeholder="username@upi or username@okaxis" className="bg-surface-container" />
                <p className="text-xs text-on-surface-variant/70">Google Pay, PhonePe, Paytm, and BHIM UPI supported.</p>
              </div>
            )}

            {method === "paypal" && (
              <div className="rounded-lg border border-outline-variant bg-surface p-4 text-center text-body-sm text-on-surface-variant">
                You will be redirected to PayPal to complete the one-time $19 USD authorization.
              </div>
            )}

            {method === "applepay" && (
              <div className="rounded-lg border border-outline-variant bg-surface p-4 text-center text-body-sm text-on-surface-variant">
                Authenticate using Touch ID / Face ID on your device for instant $19 checkout.
              </div>
            )}

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="terms"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="rounded border-outline-variant text-primary focus:ring-primary"
              />
              <label htmlFor="terms" className="text-xs text-on-surface-variant">
                I accept the terms of service and confirm a one-time charge of <strong>$19.00 USD</strong>.
              </label>
            </div>

            <Button type="submit" disabled={processing || !termsAccepted} className="w-full h-11 text-label-md font-bold">
              {processing ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Verifying Gateway Authorization…
                </>
              ) : (
                <>
                  <Lock className="size-4" />
                  Pay $19.00 USD Now
                </>
              )}
            </Button>
          </form>
        </main>
      </div>
    </div>
  );
}
