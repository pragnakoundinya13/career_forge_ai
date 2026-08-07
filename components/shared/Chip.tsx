import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const variants = {
  default: "border-outline-variant bg-surface-variant text-on-surface",
  primary:
    "border-primary/20 bg-primary/10 text-primary",
  outline: "border-outline-variant bg-transparent text-on-surface-variant",
  danger: "border-error-container bg-error-container text-on-error-container",
  tertiary:
    "border-tertiary-container/30 bg-tertiary-container/10 text-tertiary-fixed-dim",
} as const;

type ChipProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function Chip({ children, variant = "default", className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-xs leading-normal font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
