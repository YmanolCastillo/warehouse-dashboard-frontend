import type { KanbanColumnId } from "@/shared/types/kanban";
import type { OrderStatus } from "@/shared/types/order";
import type { ShipmentStatus } from "@/shared/types/shipment";

export function columnToOrderStatus(columnId: KanbanColumnId): OrderStatus {
  return columnId;
}

const COLUMN_TO_SHIPMENT: Record<KanbanColumnId, ShipmentStatus> = {
  Receiving: "Scheduled",
  "Put Away": "Arrived",
  Picking: "Unloading",
  "Pre-Ship Audit": "Unloading",
  Outbound: "Unloading",
};

export function columnToShipmentStatus(
  columnId: KanbanColumnId
): ShipmentStatus {
  return COLUMN_TO_SHIPMENT[columnId];
}
