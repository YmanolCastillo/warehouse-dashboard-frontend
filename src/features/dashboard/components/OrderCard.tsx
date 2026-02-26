"use client";

import type { OrderCardProps } from "@/shared/types/order";
import { isAtRisk } from "../utils/isAtRisk";
import { AtRiskBadge } from "./AtRiskBadge";
import { AgingIndicator } from "./AgingIndicator";
import { ScoreBar } from "./ScoreBar";

const CARD_BASE_CLASS =
  "rounded-xl border border-zinc-200/80 bg-white p-3.5 shadow-sm transition-all duration-200 dark:border-zinc-700/80 dark:bg-zinc-900";
const CARD_AT_RISK_CLASS =
  "rounded-xl border border-red-300/80 bg-red-50/90 p-3.5 shadow-sm transition-all duration-200 dark:border-red-800/60 dark:bg-red-950/40";

export function OrderCard({ order, columnId }: OrderCardProps) {
  const units = order.units ?? 0;
  const pallets =
    Math.ceil(
      (order.lineItems?.reduce((s, li) => s + li.quantity, 0) || units) / 50,
    ) || 1;

  if (!order.id) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3 text-sm text-zinc-500 dark:border-zinc-600 dark:bg-zinc-800">
        Data unavailable
      </div>
    );
  }

  const atRisk = isAtRisk(order);
  const baseProps = {
    "aria-label": `Order ${order.id}, status ${order.status}${atRisk ? ", at risk" : ""}`,
    className: atRisk ? CARD_AT_RISK_CLASS : CARD_BASE_CLASS,
  };

  const header = (
    <div className="flex items-start justify-between gap-2">
      <p className="text-xs text-zinc-500">ID: {order.id.slice(0, 8)}</p>
      <AgingIndicator createdAt={order.createdAt} />
    </div>
  );

  switch (columnId) {
    case "Receiving":
      return (
        <div {...baseProps}>
          {header}
          <p className="font-medium">Order receiving</p>
          <p className="text-sm">Units: {units}</p>
          <p className="text-sm">Status: {order.status}</p>
        </div>
      );
    case "Put Away":
      return (
        <div {...baseProps}>
          {header}
          <p className="font-medium">Pallets pending: {pallets}</p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            In progress:{" "}
            {order.palletsInProgress != null ? order.palletsInProgress : "—"}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Available:{" "}
            {order.availableLocations != null ? order.availableLocations : "—"}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Capacity:{" "}
            {order.slotUsagePercent != null ? `${order.slotUsagePercent}%` : "—"}
          </p>
        </div>
      );
    case "Picking":
      return (
        <div {...baseProps}>
          {header}
          <p className="font-medium">{order.assignedUser ?? "Unassigned"}</p>
          <p className="text-sm">Units: {units}</p>
          <ScoreBar score={order.priorityScore} />
        </div>
      );
    case "Pre-Ship Audit":
      return (
        <div {...baseProps}>
          {header}
          <p className="font-medium">Under audit</p>
          <p className="text-sm">
            Pass: {order.auditPassRate != null ? `${order.auditPassRate}%` : "—"}
          </p>
        </div>
      );
    case "Outbound":
      return (
        <div {...baseProps}>
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs text-zinc-500">ID: {order.id.slice(0, 8)}</p>
            <div className="flex items-center gap-2">
              <AgingIndicator createdAt={order.createdAt} />
              {atRisk && <AtRiskBadge />}
            </div>
          </div>
          <p className="font-medium">Order outbound</p>
          <p className="text-sm">Status: {order.status}</p>
        </div>
      );
    default:
      return (
        <div {...baseProps}>
          {header}
          <p className="text-sm">Status: {order.status}</p>
          <p className="text-sm">Units: {units}</p>
        </div>
      );
  }
}
