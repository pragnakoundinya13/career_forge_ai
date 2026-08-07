"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { mobileBottomNav } from "./nav-items";

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-outline-variant bg-surface-container-lowest lg:hidden"
    >
      <div className="grid h-16 grid-cols-4 pb-[env(safe-area-inset-bottom)]">
        {mobileBottomNav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-label-sm",
                active
                  ? "border-t-2 border-primary text-primary"
                  : "border-t-2 border-transparent text-on-surface-variant transition-colors hover:text-primary"
              )}
            >
              <item.icon className="size-5" aria-hidden="true" />
              <span className="text-[10px]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
