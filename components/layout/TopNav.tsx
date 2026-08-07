"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Menu, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MobileMenu } from "./MobileMenu";
import { UserAvatarMenu } from "./UserAvatarMenu";
import { useAuth } from "@/lib/auth/AuthContext";

export function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface">
      <div className="flex h-16 items-center justify-between gap-4 px-4 lg:px-6">
        <div className="flex items-center gap-3 lg:hidden">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Open navigation menu"
            className="text-on-surface-variant hover:text-primary"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-5" aria-hidden="true" />
          </Button>
          <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" aria-hidden="true" />
            <span className="text-headline-md font-bold text-primary">
              CareerForge AI
            </span>
          </Link>
        </div>
        <div className="hidden lg:block" />

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hidden text-primary sm:inline-flex"
                render={<Link href="/admin" />}
              >
                Switch to Admin
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Notifications"
                className="text-on-surface-variant hover:text-primary"
              >
                <Bell className="size-5" aria-hidden="true" />
              </Button>

              <UserAvatarMenu />
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" render={<Link href="/login" />}>
                Login
              </Button>
              <Button size="sm" render={<Link href="/register" />}>
                Register
              </Button>
            </>
          )}
        </div>
      </div>

      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </header>
  );
}
