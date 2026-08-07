import { CheckCircle2 } from "lucide-react";

import { cn } from "@/lib/utils";

type SuccessAlertProps = {
  title: string;
  description?: string;
  className?: string;
};

export function SuccessAlert({ title, description, className }: SuccessAlertProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex items-start gap-2 rounded-lg border border-primary/40 bg-primary/10 p-3 text-left",
        className
      )}
    >
      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
      <div>
        <p className="text-body-sm font-medium text-on-surface">{title}</p>
        {description ? (
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
