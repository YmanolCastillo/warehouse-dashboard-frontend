"use client";

import { Check, AlertTriangle } from "lucide-react";
import { SCORE_AT_RISK_THRESHOLD } from "../constants";
import { ScoreBarProps } from "@/shared/types/scoreBar";

export function ScoreBar({ score, ariaLabel }: ScoreBarProps) {
  const value = score ?? 100;
  const isAtRisk = value < SCORE_AT_RISK_THRESHOLD;

  if (value >= 100) {
    return (
      <span
        className="inline-flex items-center gap-1 text-xs text-green-700 dark:text-green-400"
        aria-label={ariaLabel ?? "Score OK"}
      >
        <Check className="h-3 w-3" aria-hidden />
        OK
      </span>
    );
  }

  return (
    <div
      className="flex items-center gap-2"
      aria-label={ariaLabel ?? `Score ${value}`}
    >
      <div className="h-2 w-16 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
        <div
          className={`h-full ${isAtRisk ? "bg-red-500" : "bg-green-500"}`}
          style={{ width: `${Math.min(100, value)}%` }}
        />
      </div>
      <span
        className={`inline-flex items-center gap-1 text-xs ${
          isAtRisk
            ? "text-red-700 dark:text-red-400"
            : "text-green-700 dark:text-green-400"
        }`}
      >
        {isAtRisk && <AlertTriangle className="h-3 w-3" aria-hidden />}
        {value}
      </span>
    </div>
  );
}
