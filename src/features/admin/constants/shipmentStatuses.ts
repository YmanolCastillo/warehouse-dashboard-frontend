import type { ShipmentStatus } from "@/shared/types/shipment";

export const SHIPMENT_STATUS_OPTIONS: {
  value: ShipmentStatus;
  label: string;
}[] = [
  { value: "Scheduled", label: "Scheduled" },
  { value: "Arrived", label: "Arrived" },
  { value: "Unloading", label: "Unloading" },
];
