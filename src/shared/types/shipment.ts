import { KanbanColumnId } from "@/shared/types/kanban";

export type ShipmentStatus = "Scheduled" | "Arrived" | "Unloading";

export const SHIPMENT_STATUS_VALUES: ShipmentStatus[] = [
  "Scheduled",
  "Arrived",
  "Unloading",
];

export interface Shipment {
  id: string;
  carrier: string;
  eta: string;
  pallets: number;
  dock: string;
  status: ShipmentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ShipmentCardProps {
  shipment: Shipment;
  columnId: KanbanColumnId;
}

export interface ShipmentFormProps {
  shipment?: Shipment | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}
