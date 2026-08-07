"use client";

import { useState } from "react";
import {
  X,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Loader2,
  Download,
  QrCode,
  DollarSign,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePlacementContext } from "@/lib/context/PlacementContext";
import { cn } from "@/lib/utils";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { completePayment, isPremium } = usePlacementContext();
  const [method, setMethod] = useState<"card" | "paypal" | "upi" | "applepay">("card");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failed, setFailed] = useState(false);
  const [txnId, setTxnId] = useState("");

  // Form inputs
  const [cardName, setCardName] = useState("Pragna Candidate");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvc, setCvc] = useState("888");
  const [upiId, setUpiId] = useState("pragna@upi");
  const [termsAccepted, setTermsAccepted] = useState(true);

  if (!open) return null;

  function handlePay(e: React.FormEvent) {
    e.preventDefault();
    if (!termsAccepted) return;

    setProcessing(true);
    setFailed(false);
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
              ? `UPI (${upiId || "VPA"})`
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="flex max-h-[92vh] w-full max-w-xl flex-col rounded-xl border border-outline-variant bg-surface-container-high shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4 bg-surface-container">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Lock className="size-4" />
            </div>
            <div>
              <h2 className="text-headline-sm font-bold text-on-surface">Stripe Secure Checkout</h2>
              <p className="text-body-sm text-on-surface-variant">$19.00 One-Time Lifetime Candidate Pass</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {success || isPremium ? (
            <div className="flex flex-col items-center justify-center text-center space-y-4 py-4 animate-in fade-in">
              <div className="flex size-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                <CheckCircle2 className="size-8" />
              </div>

              <div>
                <span className="text-label-sm font-bold text-emerald-400 uppercase">Payment Authorized & Verified</span>
                <h3 className="text-headline-sm font-bold text-on-surface mt-0.5">✨ Premium Access Unlocked!</h3>
                <p className="mt-1 text-body-sm text-on-surface-variant max-w-sm">
                  Your payment of <strong>$19.00 USD</strong> was processed successfully.
                </p>
              </div>

              <div className="w-full rounded-lg border border-outline-variant bg-surface p-4 text-left space-y-1.5 text-body-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Transaction Ref:</span>
                  <strong className="text-on-surface font-mono">{txnId || "TXN-894201"}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Amount Paid:</span>
                  <strong className="text-emerald-400">$19.00 USD</strong>
                </div>
              </div>

              <div className="flex gap-2 w-full pt-2">
                <Button variant="outline" size="sm" onClick={handleDownloadInvoice} className="flex-1">
                  <Download className="size-3.5" />
                  PDF Invoice
                </Button>
                <Button size="sm" onClick={onClose} className="flex-1">
                  Continue Platform
                  <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Order Summary Box */}
              <div className="rounded-xl border border-primary/30 bg-primary/10 p-4 space-y-2">
                <div className="flex justify-between items-center text-on-surface">
                  <span className="text-label-md font-bold">Transparent Candidate Pass</span>
                  <span className="text-headline-sm font-extrabold text-primary">$19.00 USD</span>
                </div>
                <p className="text-xs text-on-surface-variant">
                  One-Time Payment • No Subscription • Includes AI Tools, Resume Booster, and Priority Recruiter Visibility.
                </p>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2">
                <Label className="label-caps text-label-md text-on-surface-variant">Select Payment Method</Label>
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
                          "flex flex-col items-center gap-1.5 rounded-lg border p-2.5 text-xs font-semibold transition-all",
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
              </div>

              {/* Form Input Fields */}
              <form onSubmit={handlePay} className="space-y-3">
                {method === "card" && (
                  <div className="space-y-2.5">
                    <div className="flex flex-col gap-1">
                      <Label className="label-caps text-label-md text-on-surface-variant">Cardholder Name</Label>
                      <Input
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        required
                        className="bg-surface h-9"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <Label className="label-caps text-label-md text-on-surface-variant">Card Number</Label>
                      <Input
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        required
                        className="bg-surface h-9 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col gap-1">
                        <Label className="label-caps text-label-md text-on-surface-variant">Expiry</Label>
                        <Input
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          placeholder="MM/YY"
                          required
                          className="bg-surface h-9"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <Label className="label-caps text-label-md text-on-surface-variant">CVC</Label>
                        <Input
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          placeholder="3 digits"
                          required
                          className="bg-surface h-9"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {method === "upi" && (
                  <div className="space-y-1.5 rounded-lg border border-outline-variant bg-surface p-3 text-body-sm">
                    <Label className="label-caps text-label-md text-on-surface-variant">UPI ID / Virtual Address</Label>
                    <Input
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@upi"
                      className="bg-surface-container h-9"
                    />
                  </div>
                )}

                {method === "paypal" && (
                  <div className="rounded-lg border border-outline-variant bg-surface p-3 text-center text-xs text-on-surface-variant">
                    You will be redirected to PayPal for $19 USD authorization.
                  </div>
                )}

                {method === "applepay" && (
                  <div className="rounded-lg border border-outline-variant bg-surface p-3 text-center text-xs text-on-surface-variant">
                    Authenticate using Touch ID / Face ID for instant $19 checkout.
                  </div>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="terms-modal"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="rounded border-outline-variant text-primary focus:ring-primary"
                  />
                  <label htmlFor="terms-modal" className="text-xs text-on-surface-variant">
                    I confirm a one-time charge of <strong>$19.00 USD</strong>.
                  </label>
                </div>

                <div className="border-t border-outline-variant pt-3 flex justify-end gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" disabled={processing || !termsAccepted}>
                    {processing ? (
                      <>
                        <Loader2 className="size-3.5 animate-spin" />
                        Verifying Gateway…
                      </>
                    ) : (
                      <>
                        <Lock className="size-3.5" />
                        Pay $19.00 USD Now
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
