import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Footer } from "./Footer";
import { MobileBottomNav } from "./MobileBottomNav";
import { SideNav } from "./SideNav";
import { TopNav } from "./TopNav";

type AppShellProps = {
  children: ReactNode;
  fillHeight?: boolean;
};

export function AppShell({ children, fillHeight = false }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-background">
      <SideNav />
      <div className="flex min-h-dvh flex-col lg:pl-64">
        <TopNav />
        <main
          className={cn(
            "flex-1",
            fillHeight
              ? "h-[calc(100dvh-4rem)] overflow-hidden"
              : "pt-4 pb-24 lg:pt-6 lg:pb-10"
          )}
        >
          <div
            className={cn(
              "mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8",
              fillHeight ? "h-full" : ""
            )}
          >
            {children}
          </div>
        </main>
        {!fillHeight ? <Footer /> : null}
      </div>
      <MobileBottomNav />
    </div>
  );
}
