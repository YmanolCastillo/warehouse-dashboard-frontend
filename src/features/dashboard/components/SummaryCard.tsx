"use client";

import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { SummaryCardProps } from "@/shared/types/card";

export function SummaryCard({
  title,
  orders,
  ordersLabel = "Orders",
  secondaryValue,
  secondaryLabel,
  comparison,
}: SummaryCardProps) {
  const TrendIcon =
    comparison?.trend === "up"
      ? ArrowUpRight
      : comparison?.trend === "down"
        ? ArrowDownRight
        : Minus;
  const trendColor =
    comparison?.trend === "up"
      ? "text-emerald-600 dark:text-emerald-400"
      : comparison?.trend === "down"
        ? "text-red-600 dark:text-red-400"
        : "text-zinc-500 dark:text-zinc-400";

  return (
    <div
      className="rounded-xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm dark:border-zinc-700/80 dark:bg-zinc-900/90"
      role="region"
      aria-label={title}
    >
      <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {title}
      </h3>
      <div className="space-y-2">
        <div>
          <p className="text-2xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            {orders} {ordersLabel}
          </p>
          {comparison && comparison.diff > 0 && (
            <p className={`mt-1 flex items-center gap-1 text-xs ${trendColor}`}>
              <TrendIcon className="size-3.5" aria-hidden />
              {comparison.trend === "up"
                ? "+"
                : comparison.trend === "down"
                  ? "−"
                  : ""}
              {comparison.diff} {comparison.label}
            </p>
          )}
        </div>
        {secondaryValue !== undefined && secondaryLabel && (
          <div>
            <p className="text-lg font-semibold tabular-nums text-zinc-800 dark:text-zinc-200">
              {secondaryValue}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {secondaryLabel}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
