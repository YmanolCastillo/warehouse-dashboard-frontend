import type { OrderStatus } from "@/shared/types/order";

export const ORDER_STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "Receiving", label: "Receiving" },
  { value: "Put Away", label: "Put Away" },
  { value: "Picking", label: "Picking" },
  { value: "Pre-Ship Audit", label: "Pre-Ship Audit" },
  { value: "Outbound", label: "Outbound" },
];
