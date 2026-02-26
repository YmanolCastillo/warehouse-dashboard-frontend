"use client";

import { AlertCircle } from "lucide-react";
import { FulfillmentGauge } from "./FulfillmentGauge";
import { ProcessingCardProps } from "@/shared/types/card";

export function ProcessingCard({
  unfulfilledCount,
  percentOnTime,
  returnsToProcess,
}: ProcessingCardProps) {
  return (
    <div
      className="rounded-xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm dark:border-zinc-700/80 dark:bg-zinc-900/90"
      role="region"
      aria-label="Processing state"
    >
      <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Processing
      </h3>
      <div className="space-y-4">
        {/* Unfulfilled - prominent alert */}
        <div className="relative rounded-lg bg-zinc-800/90 px-4 py-3 dark:bg-zinc-800/80">
          <p className="text-2xl font-bold tabular-nums text-white">
            {unfulfilledCount} pending orders
          </p>
          <AlertCircle
            className="absolute right-2 top-2 size-5 text-red-500"
            aria-hidden
          />
        </div>

        {/* Gauge */}
        <FulfillmentGauge
          value={percentOnTime}
          title="% on time (ETA)"
          unit="%"
        />

        {/* Returns */}
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {returnsToProcess} shipments to process
        </p>
      </div>
    </div>
  );
}
