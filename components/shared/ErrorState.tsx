import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ErrorStateProps = {
  title?: string;
  description?: any;
  action?: ReactNode;
  className?: string;
};

export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't process this request. Please try again.",
  action,
  className,
}: ErrorStateProps) {
  let displayDesc = "An unexpected error occurred.";

  if (typeof description === "string") {
    displayDesc = description === "{}" ? "Authentication service error. Please check your credentials." : description;
  } else if (description instanceof Error) {
    displayDesc = description.message;
  } else if (typeof description === "object" && description !== null) {
    displayDesc = description.message || description.error_description || description.msg || "Authentication error.";
  }

  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl border border-error/40 bg-error-container/20 p-6 text-center",
        className
      )}
    >
      <h3 className="text-body-md font-semibold text-on-surface">{title}</h3>
      <p className="max-w-sm text-body-sm text-on-surface-variant break-words">
        {displayDesc}
      </p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
