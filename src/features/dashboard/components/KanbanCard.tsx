"use client";

import type { KanbanItem } from "../../../shared/types/kanban";
import type { KanbanColumnId } from "../../../shared/types/kanban";
import { OrderCard } from "./OrderCard";
import { ShipmentCard } from "./ShipmentCard";

interface KanbanCardProps {
  item: KanbanItem;
  columnId: KanbanColumnId;
  onClick?: () => void;
}

export function KanbanCard({ item, columnId, onClick }: KanbanCardProps) {
  const content =
    item.type === "order" ? (
      <OrderCard order={item.data} columnId={columnId} />
    ) : (
      <ShipmentCard shipment={item.data} columnId={columnId} />
    );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group w-full cursor-pointer text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-warehouse-operational focus-visible:ring-offset-2 active:translate-y-0"
        aria-label={
          item.type === "order"
            ? `Order ${item.data.id}, view details`
            : `Shipment ${item.data.id}, view details`
        }
      >
        {content}
      </button>
    );
  }

  return content;
}
