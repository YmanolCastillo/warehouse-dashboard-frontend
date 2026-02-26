import type { Order } from "@/shared/types/order";
import type { Shipment } from "@/shared/types/shipment";
import { ORDER_STATUS_VALUES } from "@/shared/types/order";
import { SHIPMENT_STATUS_VALUES } from "@/shared/types/shipment";
import type { KanbanColumnId, KanbanItem } from "../../../shared/types/kanban";

function isValidOrderStatus(s: string): s is Order["status"] {
  return ORDER_STATUS_VALUES.includes(s as Order["status"]);
}

function isValidShipmentStatus(s: string): s is Shipment["status"] {
  return SHIPMENT_STATUS_VALUES.includes(s as Shipment["status"]);
}

export function groupByStatus(
  orders: Order[],
  shipments: Shipment[],
): Record<KanbanColumnId, KanbanItem[]> {
  const result: Record<KanbanColumnId, KanbanItem[]> = {
    Receiving: [],
    "Put Away": [],
    Picking: [],
    "Pre-Ship Audit": [],
    Outbound: [],
  };

  const shipmentCol: Record<Shipment["status"], KanbanColumnId> = {
    Scheduled: "Receiving",
    Arrived: "Put Away",
    Unloading: "Outbound",
  };
  for (const shipment of shipments) {
    if (!isValidShipmentStatus(shipment.status)) {
      console.warn("Invalid shipment status:", shipment.status, shipment.id);
      continue;
    }
    result[shipmentCol[shipment.status]].push({ type: "shipment", data: shipment });
  }

  for (const order of orders) {
    if (!isValidOrderStatus(order.status)) {
      console.warn("Invalid order status:", order.status, order.id);
      continue;
    }
    const col = order.status === "Receiving" ? "Receiving" : order.status;
    result[col].push({ type: "order", data: order });
  }

  return result;
}

export type { KanbanColumnId, KanbanItem } from "../../../shared/types/kanban";
