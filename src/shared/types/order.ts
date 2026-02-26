import type { KanbanColumnId } from "@/shared/types/kanban";
import {
  DailyDataPoint,
  HourlyDataPoint,
} from "@/features/dashboard/utils/chartData";

export type OrderStatus =
  | "Receiving"
  | "Put Away"
  | "Picking"
  | "Pre-Ship Audit"
  | "Outbound";

export const ORDER_STATUS_VALUES: OrderStatus[] = [
  "Receiving",
  "Put Away",
  "Picking",
  "Pre-Ship Audit",
  "Outbound",
];

export interface LineItem {
  item: string;
  quantity: number;
}

export interface Order {
  id: string;
  status: OrderStatus;
  units: number;
  lineItems: LineItem[];
  assignedUser?: string;
  priorityScore?: number;
  createdAt: string;
  updatedAt: string;
  eta?: string;
  /** Pre-Ship Audit: % of items passed (0-100). */
  auditPassRate?: number;
  /** Put Away: % of slot/capacity used (0-100). */
  slotUsagePercent?: number;
  /** Put Away: pallets currently being put away. */
  palletsInProgress?: number;
  /** Put Away: count of available slot locations. */
  availableLocations?: number;
}

export interface OrderCardProps {
  order: Order;
  columnId: KanbanColumnId;
}

export interface OrdersBarChartProps {
  data: HourlyDataPoint[] | DailyDataPoint[];
  title: string;
  xKey: string;
}
