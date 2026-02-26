"use client";

import type { KanbanItem } from "@/shared/types/kanban";
import type { KanbanColumnId } from "@/shared/types/kanban";
import { OrderCard } from "./OrderCard";
import { ShipmentCard } from "./ShipmentCard";

interface KanbanCardPreviewProps {
  item: KanbanItem;
  columnId: KanbanColumnId;
}

/** Card content for DragOverlay - no click, no drag handle */
export function KanbanCardPreview({ item, columnId }: KanbanCardPreviewProps) {
  return item.type === "order" ? (
    <OrderCard order={item.data} columnId={columnId} />
  ) : (
    <ShipmentCard shipment={item.data} columnId={columnId} />
  );
}
