import { BillingPage } from "@/components/billing/BillingPage";

export const metadata = {
  title: "Billing & Receipts | CareerForge AI",
  description: "Manage candidate subscription status, transaction history, and downloadable invoices.",
};

export default function BillingPageRoute() {
  return <BillingPage />;
}
