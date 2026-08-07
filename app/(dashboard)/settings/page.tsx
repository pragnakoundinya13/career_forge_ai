import type { Metadata } from "next";
import { SettingsView } from "@/components/settings/SettingsView";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your CareerForge AI preferences and account settings.",
};

export default function SettingsPage() {
  return <SettingsView />;
}
