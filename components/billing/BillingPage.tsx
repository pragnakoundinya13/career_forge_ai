"use client";

import { useState } from "react";
import { CreditCard, Download, ShieldCheck, CheckCircle2, Sparkles, ArrowUpRight, DollarSign } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/shared/Chip";
import { usePlacementContext } from "@/lib/context/PlacementContext";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";

export function BillingPage() {
  const { isPremium, transactions } = usePlacementContext();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  function handleDownloadInvoice(txnId: string, amount: number, date: string, method: string) {
    const invoiceText =
      `CareerForge AI - Payment Receipt & Official Invoice\n` +
      `-----------------------------------------------------\n` +
      `Transaction ID: ${txnId}\n` +
      `Date: ${date}\n` +
      `Item: Transparent Candidate Lifetime Pass ($19 One-Time)\n` +
      `Subtotal: $${amount}.00 USD\n` +
      `Taxes & Fees: $0.00 (No Hidden Charges)\n` +
      `Total Paid: $${amount}.00 USD\n` +
      `Payment Method: ${method}\n` +
      `Status: SUCCESS / PAID IN FULL\n`;

    const blob = new Blob([invoiceText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${txnId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <CreditCard className="size-5" />
          </div>
          <h1 className="text-headline-md text-on-surface">Billing & Receipts</h1>
        </div>
        <p className="mt-1 text-body-sm text-on-surface-variant">
          Manage your candidate subscription status, transaction history, and downloadable invoices.
        </p>
      </div>

      {/* Active Plan Overview Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/10 p-6 text-on-surface">
        <div className="flex items-start gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary font-bold">
            <Sparkles className="size-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-label-sm font-bold text-primary uppercase">Active Membership</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                <CheckCircle2 className="size-3" />
                {isPremium ? "Premium Candidate Active" : "Free Candidate Plan"}
              </span>
            </div>
            <h2 className="text-headline-sm font-bold text-on-surface">
              {isPremium ? "Transparent Candidate Lifetime Pass" : "Standard Student Plan"}
            </h2>
            <p className="mt-0.5 text-body-sm text-on-surface-variant">
              {isPremium
                ? "$19.00 USD One-Time Fee • Lifetime Access • No Subscription or Recurring Charges"
                : "Upgrade for $19.00 USD one-time to unlock AI tools and priority recruiter placement."}
            </p>
          </div>
        </div>

        {!isPremium && (
          <Button onClick={() => setCheckoutOpen(true)}>
            Upgrade to Premium ($19)
            <ArrowUpRight className="size-4" />
          </Button>
        )}
      </div>

      {/* Transactions History Table */}
      <div className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-low overflow-hidden shadow-sm">
        <div className="border-b border-outline-variant p-4 bg-surface-container flex items-center justify-between">
          <h2 className="text-label-lg font-bold text-on-surface">Billing & Transaction History</h2>
          <Button size="sm" variant="outline" onClick={() => setCheckoutOpen(true)}>
            Initiate Checkout ($19)
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-body-sm">
            <thead className="border-b border-outline-variant/60 bg-surface text-label-sm text-on-surface-variant uppercase">
              <tr>
                <th className="px-5 py-3">Transaction ID</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {transactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-surface-container transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-on-surface">{txn.id}</td>
                  <td className="px-5 py-4 text-on-surface-variant">{txn.date}</td>
                  <td className="px-5 py-4 font-semibold text-on-surface">{txn.planName}</td>
                  <td className="px-5 py-4 text-on-surface-variant">{txn.method}</td>
                  <td className="px-5 py-4 font-extrabold text-primary">${txn.amount}.00 {txn.currency}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold text-emerald-400 border border-emerald-500/20">
                      <CheckCircle2 className="size-3" />
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownloadInvoice(txn.id, txn.amount, txn.date, txn.method)}
                      className="h-8 text-xs"
                    >
                      <Download className="size-3.5" />
                      PDF Invoice
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
