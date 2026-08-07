import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  trend?: ReactNode;
  className?: string;
};

export function StatCard({
  label,
  value,
  icon,
  meta,
  trend,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-[140px] flex-col justify-between overflow-hidden rounded-lg border border-outline-variant bg-surface-container p-4 transition-colors hover:border-outline",
        className
      )}
    >
      {icon ? (
        <div className="pointer-events-none absolute top-0 right-0 p-2 opacity-15">
          {icon}
        </div>
      ) : null}
      <div>
        <h3 className="label-caps text-label-sm text-on-surface-variant">
          {label}
        </h3>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-display-lg font-bold text-on-surface">
            {value}
          </span>
          {trend ? <span className="text-body-sm text-primary">{trend}</span> : null}
        </div>
      </div>
      {meta ? (
        <p className="text-body-sm text-on-surface-variant">{meta}</p>
      ) : null}
    </div>
  );
}
