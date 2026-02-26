"use client";

interface FulfillmentGaugeProps {
  value: number;
  title?: string;
  min?: number;
  max?: number;
  unit?: string;
}

export function FulfillmentGauge({
  value,
  title = "Average fulfillment",
  min = 0,
  max = 100,
  unit = "%",
}: FulfillmentGaugeProps) {
  const clamped = Math.min(max, Math.max(min, value));
  const pct = ((clamped - min) / (max - min)) * 100;

  const getColor = () => {
    if (pct >= 70) return "#22c55e";
    if (pct >= 40) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="flex flex-col items-center">
      {title && (
        <p className="mb-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {title}
        </p>
      )}
      <div className="relative size-32">
        <svg
          viewBox="0 0 100 60"
          className="size-full text-zinc-200 dark:text-zinc-700"
        >
          {/* Background arc */}
          <path
            d="M 5 55 A 45 45 0 0 1 95 55"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Value arc */}
          <path
            d="M 5 55 A 45 45 0 0 1 95 55"
            fill="none"
            stroke={getColor()}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${Math.PI * 45 * (pct / 100)} 999`}
            className="transition-all duration-500"
          />
        </svg>
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center"
          style={{ transform: "translate(-50%, 20%)" }}
        >
          <span className="text-xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
            {value}
            {unit}
          </span>
        </div>
      </div>
    </div>
  );
}
