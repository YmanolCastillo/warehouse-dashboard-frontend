"use client";

import { AlertTriangle } from "lucide-react";

interface AtRiskBadgeProps {
  ariaLabel?: string;
}

export function AtRiskBadge({
  ariaLabel = "At risk - requires attention",
}: AtRiskBadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded bg-red-200 px-2 py-0.5 text-xs font-medium text-red-900 dark:bg-red-900/50 dark:text-red-200"
      role="status"
      aria-label={ariaLabel}
    >
      <AlertTriangle className="h-3 w-3" aria-hidden />
      At risk
    </span>
  );
}
