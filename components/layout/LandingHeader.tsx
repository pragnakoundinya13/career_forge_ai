"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/AuthContext";
import { UserAvatarMenu } from "./UserAvatarMenu";

const landingLinks = [
  { label: "Features", href: "#features" },
  { label: "AI Assistant", href: "/student/assistant" },
  { label: "Resume Builder", href: "/student/resumes" },
  { label: "Jobs", href: "/student/jobs" },
  { label: "Pricing", href: "#pricing" },
];

export function LandingHeader() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="size-5" aria-hidden="true" />
          </div>
          <span className="text-headline-md font-bold text-primary">
            CareerForge AI
          </span>
        </Link>

        <nav
          aria-label="Landing"
          className="hidden items-center gap-6 md:flex"
        >
          {landingLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-body-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Button variant="ghost" size="sm" render={<Link href="/dashboard" />}>
                Dashboard
              </Button>
              <UserAvatarMenu />
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" className="hidden md:inline-flex" render={<Link href="/login" />}>
                Login
              </Button>
              <Button size="sm" render={<Link href="/register" />}>
                Register
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
