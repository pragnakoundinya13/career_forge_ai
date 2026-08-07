import { cn } from "@/lib/utils";

type CircularGaugeProps = {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  className?: string;
};

const CIRCUMFERENCE = 2 * Math.PI * 45;

export function CircularGauge({
  value,
  size = 160,
  stroke = 8,
  label = "/ 100",
  className,
}: CircularGaugeProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const offset = CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-surface-container-highest"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          className="text-primary transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-display-lg font-bold text-primary">
          {clamped}
        </span>
        <span className="label-caps text-label-sm text-on-surface-variant">
          {label}
        </span>
      </div>
    </div>
  );
}
