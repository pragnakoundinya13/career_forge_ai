import { AppShell } from "@/components/layout/AppShell";
import { PlacementProvider } from "@/lib/context/PlacementContext";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PlacementProvider>
      <AppShell>{children}</AppShell>
    </PlacementProvider>
  );
}
