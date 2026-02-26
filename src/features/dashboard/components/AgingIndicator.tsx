"use client";

import { formatAging } from "@/shared/utils/formatAging";
import { Clock } from "lucide-react";
import { AGING_THRESHOLDS } from "../constants";

interface AgingIndicatorProps {
  createdAt: string | Date;
  ariaLabel?: string;
}

function getAgingColor(createdAt: string | Date): string {
  const date = typeof createdAt === "string" ? new Date(createdAt) : createdAt;
  const hours = (Date.now() - date.getTime()) / (1000 * 60 * 60);

  if (hours < AGING_THRESHOLDS.GREEN_HOURS)
    return "text-green-700 dark:text-green-400";
  if (hours < AGING_THRESHOLDS.AMBER_HOURS)
    return "text-amber-700 dark:text-amber-400";
  return "text-red-700 dark:text-red-400";
}

export function AgingIndicator({ createdAt, ariaLabel }: AgingIndicatorProps) {
  const colorClass = getAgingColor(createdAt);
  const label = formatAging(createdAt);

  return (
    <span
      className={`inline-flex items-center gap-1 text-xs ${colorClass}`}
      aria-label={ariaLabel ?? `Created ${label} ago`}
    >
      <Clock className="h-3 w-3" aria-hidden />
      {label}
    </span>
  );
}
