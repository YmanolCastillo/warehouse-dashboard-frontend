import type { Order } from "@/shared/types/order";
import type { Shipment } from "@/shared/types/shipment";

export type KanbanColumnId =
  | "Receiving"
  | "Put Away"
  | "Picking"
  | "Pre-Ship Audit"
  | "Outbound";

export type KanbanItem =
  | { type: "order"; data: Order }
  | { type: "shipment"; data: Shipment };

export interface KanbanColumnProps {
  id: KanbanColumnId;
  title: string;
  items: KanbanItem[];
  onItemClick?: (item: KanbanItem) => void;
  isUpdating?: boolean;
}
