"use client";

import type { ShipmentCardProps } from "@/shared/types/shipment";
import { isAtRisk } from "../utils/isAtRisk";
import { AtRiskBadge } from "./AtRiskBadge";
import { AgingIndicator } from "./AgingIndicator";

const CARD_BASE_CLASS =
  "rounded-xl border border-zinc-200/80 bg-white p-3.5 shadow-sm transition-all duration-200 dark:border-zinc-700/80 dark:bg-zinc-900";
const CARD_AT_RISK_CLASS =
  "rounded-xl border border-red-300/80 bg-red-50/90 p-3.5 shadow-sm transition-all duration-200 dark:border-red-800/60 dark:bg-red-950/40";

export function ShipmentCard({ shipment, columnId }: ShipmentCardProps) {
  if (!shipment.id) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3 text-sm text-zinc-500 dark:border-zinc-600 dark:bg-zinc-800">
        Data unavailable
      </div>
    );
  }

  const atRisk = isAtRisk(shipment);
  const baseProps = {
    "aria-label": `Shipment ${shipment.id}, ${shipment.carrier}${atRisk ? ", at risk" : ""}`,
    className: atRisk ? CARD_AT_RISK_CLASS : CARD_BASE_CLASS,
  };

  const header = (
    <div className="flex items-start justify-between gap-2">
      <p className="text-xs text-zinc-500">ID: {shipment.id.slice(0, 8)}</p>
      <div className="flex items-center gap-2">
        <AgingIndicator createdAt={shipment.createdAt} />
        {atRisk && <AtRiskBadge />}
      </div>
    </div>
  );

  if (columnId === "Receiving") {
    return (
      <div {...baseProps}>
        {header}
        <p className="font-medium">{shipment.carrier}</p>
        <p className="text-sm">Pallets: {shipment.pallets}</p>
        <p className="text-sm">Dock: {shipment.dock}</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {shipment.status}
        </p>
      </div>
    );
  }

  return (
    <div {...baseProps}>
      {header}
      <p className="font-medium">{shipment.carrier}</p>
      <p className="text-sm">Dock: {shipment.dock}</p>
      <p className="text-sm">Status: {shipment.status}</p>
    </div>
  );
}
