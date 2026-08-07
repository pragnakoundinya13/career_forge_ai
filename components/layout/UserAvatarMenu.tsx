"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { User as UserIcon, Settings, LogOut, Shield } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/lib/auth/AuthContext";

export function UserAvatarMenu() {
  const { user, profile, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user && !profile) return null;

  const displayName = profile?.name || user?.email?.split("@")[0] || "User";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const role = profile?.role || "STUDENT";

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full border border-outline-variant p-0.5 transition-colors hover:border-primary focus:outline-none"
        aria-label="User account menu"
      >
        <Avatar className="size-8">
          <AvatarFallback className="bg-primary/10 text-label-sm font-semibold text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl border border-outline-variant bg-surface-container-high p-2 shadow-lg z-50 animate-in fade-in slide-in-from-top-2">
          <div className="border-b border-outline-variant px-3 py-2.5">
            <p className="text-label-md font-bold text-on-surface truncate">{displayName}</p>
            <p className="text-body-sm text-on-surface-variant truncate">{profile?.email || user?.email}</p>
            <div className="mt-1.5 inline-flex items-center gap-1 rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
              <Shield className="size-3" />
              {role}
            </div>
          </div>

          <div className="py-1">
            <Link
              href="/student/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-label-sm text-on-surface hover:bg-surface-container"
            >
              <UserIcon className="size-4 text-on-surface-variant" />
              My Profile
            </Link>

            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-label-sm text-on-surface hover:bg-surface-container"
            >
              <Settings className="size-4 text-on-surface-variant" />
              Settings
            </Link>
          </div>

          <div className="border-t border-outline-variant pt-1">
            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-label-sm text-destructive hover:bg-destructive/10"
            >
              <LogOut className="size-4" />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
