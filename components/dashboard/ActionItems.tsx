"use client";

import { useState } from "react";
import { Check, Clock, TriangleAlert } from "lucide-react";

import type { DashboardActionItem } from "@/lib/fixtures/dashboard";
import { cn } from "@/lib/utils";

export function ActionItems({ items }: { items: DashboardActionItem[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(items.map((item) => [item.id, Boolean(item.done)]))
  );

  return (
    <div className="flex flex-col gap-2 p-4">
      {items.map((item) => {
        const isDone = checked[item.id];
        return (
          <label
            key={item.id}
            className={cn(
              "group flex cursor-pointer items-start gap-2 rounded border p-2 transition-colors",
              isDone
                ? "border-outline-variant bg-surface-container-high"
                : "border-outline-variant bg-surface-container-high hover:border-outline"
            )}
          >
            <span className="relative mt-0.5 flex shrink-0 items-center">
              <input
                type="checkbox"
                checked={isDone}
                onChange={() =>
                  setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className="peer size-4 appearance-none rounded-sm border border-outline-variant bg-transparent transition-all checked:border-primary checked:bg-primary focus-visible:ring-2 focus-visible:ring-primary"
              />
              <Check
                className="pointer-events-none absolute top-0 left-0 hidden size-4 text-on-primary peer-checked:block"
                aria-hidden="true"
              />
            </span>
            <span className="flex-1">
              <span
                className={cn(
                  "block text-body-sm transition-colors group-hover:text-primary",
                  isDone && "text-on-surface-variant line-through"
                )}
              >
                {item.title}
              </span>
              {item.meta ? (
                <span
                  className={cn(
                    "mt-0.5 flex items-center gap-1 text-label-sm",
                    item.priority ? "text-destructive" : "text-on-surface-variant"
                  )}
                >
                  {item.priority ? (
                    <TriangleAlert className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Clock className="size-3.5" aria-hidden="true" />
                  )}
                  {item.meta}
                </span>
              ) : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}
