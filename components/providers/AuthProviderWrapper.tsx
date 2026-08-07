"use client";

import { AuthProvider } from "@/lib/auth/AuthContext";
import { PlacementProvider } from "@/lib/context/PlacementContext";

export function AuthProviderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <PlacementProvider>{children}</PlacementProvider>
    </AuthProvider>
  );
}
