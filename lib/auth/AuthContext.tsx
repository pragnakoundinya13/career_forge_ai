"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  college?: string;
  role: "STUDENT" | "ADMIN";
  avatarUrl?: string;
  isPremium: boolean;
  plan: "free" | "premium";
  subscriptionStatus: "active" | "inactive";
  paymentStatus: "paid" | "unpaid";
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  logout: async () => {},
  refreshUser: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  function checkLocalUserFallback(): boolean {
    if (typeof window !== "undefined") {
      const localUserStr = localStorage.getItem("cfa_local_user");
      if (localUserStr) {
        try {
          const parsed = JSON.parse(localUserStr);
          if (parsed && parsed.email) {
            const isMetadataPremium =
              Boolean(parsed.isPremium) ||
              parsed.plan === "premium" ||
              localStorage.getItem("cfa_is_premium") === "true";

            setUser({
              id: parsed.id || `usr-${Date.now()}`,
              email: parsed.email,
              user_metadata: {
                full_name: parsed.name,
                college: parsed.college,
                role: parsed.role || "STUDENT",
                is_premium: isMetadataPremium,
                plan: isMetadataPremium ? "premium" : "free",
              },
            } as any);

            setProfile({
              id: parsed.id || `usr-${Date.now()}`,
              email: parsed.email,
              name: parsed.name || "Candidate",
              college: parsed.college || "University",
              role: (parsed.role as "STUDENT" | "ADMIN") || "STUDENT",
              isPremium: isMetadataPremium,
              plan: isMetadataPremium ? "premium" : "free",
              subscriptionStatus: isMetadataPremium ? "active" : "inactive",
              paymentStatus: isMetadataPremium ? "paid" : "unpaid",
            });
            setLoading(false);
            return true;
          }
        } catch {}
      }
    }
    return false;
  }

  async function fetchUserProfile(authUser: User) {
    const isMetadataPremium =
      Boolean(authUser.user_metadata?.is_premium) ||
      authUser.user_metadata?.plan === "premium" ||
      (typeof window !== "undefined" && localStorage.getItem("cfa_is_premium") === "true");

    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data?.user) {
          const apiUser = json.data.user;
          const userIsPremium = isMetadataPremium || Boolean(apiUser.isPremium) || apiUser.plan === "premium";

          setProfile({
            id: apiUser.id,
            email: apiUser.email,
            name: apiUser.name,
            college: apiUser.college || authUser.user_metadata?.college || "University",
            role: apiUser.role,
            isPremium: userIsPremium,
            plan: userIsPremium ? "premium" : "free",
            subscriptionStatus: userIsPremium ? "active" : "inactive",
            paymentStatus: userIsPremium ? "paid" : "unpaid",
          });
          return;
        }
      }
    } catch {
      // Fallback profile if API call fails
    }

    setProfile({
      id: authUser.id,
      email: authUser.email || "",
      name: authUser.user_metadata?.full_name || authUser.email?.split("@")[0] || "User",
      college: authUser.user_metadata?.college || "University",
      role: (authUser.user_metadata?.role as "STUDENT" | "ADMIN") || (authUser.email?.includes("admin") || authUser.email?.includes("company") ? "ADMIN" : "STUDENT"),
      isPremium: isMetadataPremium,
      plan: isMetadataPremium ? "premium" : "free",
      subscriptionStatus: isMetadataPremium ? "active" : "inactive",
      paymentStatus: isMetadataPremium ? "paid" : "unpaid",
    });
  }

  useEffect(() => {
    const supabase = createClient();

    // 1. Initial Session Fetch
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchUserProfile(session.user);
      } else {
        const hasFallback = checkLocalUserFallback();
        if (!hasFallback) {
          setUser(null);
          setProfile(null);
        }
      }
      setLoading(false);
    }).catch(() => {
      const hasFallback = checkLocalUserFallback();
      if (!hasFallback) {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    // 2. Realtime Auth State Listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user);
          await fetchUserProfile(session.user);
        } else {
          const hasFallback = checkLocalUserFallback();
          if (!hasFallback) {
            setUser(null);
            setProfile(null);
          }
        }
        setLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function refreshUser() {
    const supabase = createClient();
    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (currentUser) {
        setUser(currentUser);
        await fetchUserProfile(currentUser);
        return;
      }
    } catch {}

    checkLocalUserFallback();
  }

  async function logout() {
    setLoading(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Fallback cleanup
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("cfa_local_user");
        localStorage.removeItem("cfa_is_premium");
        localStorage.clear();
        sessionStorage.clear();
      }
      setUser(null);
      setProfile(null);
      setLoading(false);
      router.push("/");
      router.refresh();
    }
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
