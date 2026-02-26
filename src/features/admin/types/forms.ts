import type { Order, OrderStatus } from "@/shared/types/order";
import type { ShipmentStatus } from "@/shared/types/shipment";

export interface OrderFormData {
  status: OrderStatus;
  units: number;
  lineItems: { item: string; quantity: number }[];
  assignedUser?: string;
  eta?: string;
  auditPassRate?: number;
  slotUsagePercent?: number;
  palletsInProgress?: number;
  availableLocations?: number;
}

export interface ShipmentFormData {
  carrier: string;
  eta: string;
  pallets: number;
  dock: string;
  status: ShipmentStatus;
}

export interface OrderFormProps {
  order?: Order | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}
