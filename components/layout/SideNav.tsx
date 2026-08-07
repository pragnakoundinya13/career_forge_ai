"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import { primaryNav, secondaryNav, type NavItem } from "./nav-items";

function isActive(item: NavItem, pathname: string) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isActive(item, pathname);
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-2 rounded-md border-l-4 border-transparent px-3 py-2 text-sm font-medium transition-all",
        active
          ? "translate-x-1 border-primary bg-secondary-container text-on-secondary-container"
          : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
      )}
    >
      <item.icon className="size-4 shrink-0" aria-hidden="true" />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

export function SideNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-outline-variant bg-surface-container-lowest py-6 lg:flex"
    >
      <div className="mb-8 flex items-center gap-2 px-4">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary-container text-on-primary-container">
          <Sparkles className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-headline-md font-bold text-primary">Forge AI</p>
          <p className="label-caps text-label-sm text-on-surface-variant">
            Career Co-pilot
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-2">
        {primaryNav.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
        <div className="my-2 border-t border-outline-variant" />
        {secondaryNav.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
      </div>

      <div className="px-4 pt-4">
        <Link
          href="/admin"
          className="label-caps flex items-center justify-center gap-1 rounded-lg border border-primary/40 px-3 py-2 text-label-sm text-primary transition-colors hover:bg-primary/10"
        >
          Switch to Admin
        </Link>
      </div>
    </nav>
  );
}
