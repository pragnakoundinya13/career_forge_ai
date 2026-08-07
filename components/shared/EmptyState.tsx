import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-outline-variant p-8 text-center",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant">
        {icon}
      </div>
      <h3 className="text-body-md font-medium text-on-surface">{title}</h3>
      <p className="max-w-sm text-body-sm text-on-surface-variant">
        {description}
      </p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
