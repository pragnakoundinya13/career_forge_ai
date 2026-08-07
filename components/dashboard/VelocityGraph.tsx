"use client";

import { useState } from "react";
import { BarChart3, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export interface VelocityItem {
  day: string;
  value: number;
}

const weekData: VelocityItem[] = [
  { day: "Mon", value: 4 },
  { day: "Tue", value: 7 },
  { day: "Wed", value: 3 },
  { day: "Thu", value: 9 },
  { day: "Fri", value: 6 },
  { day: "Sat", value: 2 },
  { day: "Sun", value: 5 },
];

const monthData: VelocityItem[] = [
  { day: "Wk 1", value: 18 },
  { day: "Wk 2", value: 26 },
  { day: "Wk 3", value: 32 },
  { day: "Wk 4", value: 24 },
];

export function VelocityGraph({ initialData }: { initialData?: VelocityItem[] }) {
  const [timeframe, setTimeframe] = useState<"week" | "month">("week");
  const [hoveredItem, setHoveredItem] = useState<VelocityItem | null>(null);

  const activeData = timeframe === "week" ? (initialData || weekData) : monthData;
  const maxVal = Math.max(...activeData.map((d) => d.value), 1);
  const totalApps = activeData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <section className="rounded-xl border border-outline-variant bg-surface-container p-5 transition-all hover:border-outline-variant/80">
      {/* Header with Timeframe Toggles */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/60 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded bg-primary/10 text-primary">
            <BarChart3 className="size-4" />
          </div>
          <div>
            <h2 className="text-label-md font-bold text-on-surface">Application Velocity</h2>
            <p className="text-body-sm text-on-surface-variant">
              {totalApps} applications submitted in this {timeframe}
            </p>
          </div>
        </div>

        {/* Timeframe Buttons */}
        <div className="flex items-center rounded-lg border border-outline-variant bg-surface-container-low p-0.5">
          <button
            type="button"
            onClick={() => setTimeframe("week")}
            className={cn(
              "rounded-md px-3 py-1 text-label-sm font-medium transition-all",
              timeframe === "week"
                ? "bg-primary text-on-primary shadow-sm"
                : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            Week
          </button>
          <button
            type="button"
            onClick={() => setTimeframe("month")}
            className={cn(
              "rounded-md px-3 py-1 text-label-sm font-medium transition-all",
              timeframe === "month"
                ? "bg-primary text-on-primary shadow-sm"
                : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            Month
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      {activeData.length === 0 ? (
        <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-outline-variant bg-surface-container-low text-center">
          <Info className="size-6 text-on-surface-variant/60" />
          <p className="text-body-sm text-on-surface-variant">No application data recorded for this timeframe.</p>
        </div>
      ) : (
        <div className="relative flex h-48 items-end gap-3 pt-6 border-b border-outline-variant pb-2">
          {/* Background Gridlines */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between opacity-15">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-0 w-full border-t border-outline-variant" />
            ))}
          </div>

          {/* Bars */}
          {activeData.map((bar) => {
            const heightPercent = Math.max((bar.value / maxVal) * 100, 8);
            const isHovered = hoveredItem?.day === bar.day;

            return (
              <div
                key={bar.day}
                onMouseEnter={() => setHoveredItem(bar)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => setHoveredItem(isHovered ? null : bar)}
                className="group relative flex-1 flex flex-col items-center justify-end h-full cursor-pointer"
              >
                {/* Floating Tooltip */}
                {isHovered && (
                  <div className="absolute -top-9 z-20 flex flex-col items-center animate-in fade-in zoom-in-95">
                    <div className="rounded bg-surface-bright px-2.5 py-1 text-[11px] font-bold text-on-surface shadow-md border border-outline-variant whitespace-nowrap">
                      {bar.value} Apps ({bar.day})
                    </div>
                    <div className="size-1.5 rotate-45 bg-surface-bright border-r border-b border-outline-variant -mt-1" />
                  </div>
                )}

                {/* High Contrast Visible Bar */}
                <div
                  className={cn(
                    "w-full rounded-t-md transition-all duration-300 bg-gradient-to-t from-primary/30 to-primary",
                    isHovered
                      ? "from-primary/60 to-primary shadow-[0_0_14px_rgba(138,235,255,0.6)] border-t-2 border-primary-fixed scale-105"
                      : "group-hover:from-primary/50 group-hover:to-primary"
                  )}
                  style={{ height: `${heightPercent}%` }}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Day Labels */}
      <div className="mt-2 flex justify-between px-1 text-label-sm text-on-surface-variant">
        {activeData.map((bar) => (
          <span
            key={bar.day}
            className={cn(
              "flex-1 text-center font-medium transition-colors",
              hoveredItem?.day === bar.day ? "text-primary font-bold" : ""
            )}
          >
            {bar.day}
          </span>
        ))}
      </div>
    </section>
  );
}
