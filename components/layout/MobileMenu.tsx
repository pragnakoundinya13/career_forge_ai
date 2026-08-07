"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { mobileBottomNav } from "./nav-items";

type MobileMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger className="sr-only">Open menu</DialogTrigger>
      <DialogContent className="top-0 left-0 bottom-0 h-full max-w-[300px] translate-x-0 translate-y-0 gap-0 rounded-none border-r border-outline-variant bg-surface-container-lowest p-0 sm:max-w-[300px]">
        <div className="flex items-center justify-between border-b border-outline-variant px-4 py-3">
          <DialogTitle className="text-headline-md font-bold text-primary">
            CareerForge AI
          </DialogTitle>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => onOpenChange(false)}
            className="rounded p-1 text-on-surface-variant hover:text-primary"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-3">
          {mobileBottomNav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-secondary-container text-on-secondary-container"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                )}
              >
                <item.icon className="size-4 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
          <div className="my-2 border-t border-outline-variant" />
          <Link
            href="/student/profile"
            onClick={() => onOpenChange(false)}
            className="rounded-md px-3 py-2.5 text-sm text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
          >
            Profile
          </Link>
          <Link
            href="/student/resumes"
            onClick={() => onOpenChange(false)}
            className="rounded-md px-3 py-2.5 text-sm text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
          >
            Resume Builder
          </Link>
          <Link
            href="/settings"
            onClick={() => onOpenChange(false)}
            className="rounded-md px-3 py-2.5 text-sm text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
          >
            Settings
          </Link>
          <Link
            href="/admin"
            onClick={() => onOpenChange(false)}
            className="mt-2 rounded-md border border-primary/40 px-3 py-2.5 text-sm text-primary hover:bg-primary/10"
          >
            Switch to Admin
          </Link>
        </nav>
      </DialogContent>
    </Dialog>
  );
}
