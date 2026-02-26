import type { LucideIcon } from "lucide-react";
import type { KanbanColumnId } from "../../../shared/types/kanban";
import {
  PackageCheck,
  Box,
  ClipboardList,
  ShieldCheck,
  Truck,
} from "lucide-react";

export const KANBAN_COLUMNS: {
  id: KanbanColumnId;
  title: string;
  icon: LucideIcon;
}[] = [
  { id: "Receiving", title: "Receiving", icon: PackageCheck },
  { id: "Put Away", title: "Put Away", icon: Box },
  { id: "Picking", title: "Picking", icon: ClipboardList },
  { id: "Pre-Ship Audit", title: "Pre-Ship Audit", icon: ShieldCheck },
  { id: "Outbound", title: "Outbound", icon: Truck },
];

/** Tailwind classes for column accent (border) - maps to warehouse palette */
export const COLUMN_ACCENT_CLASSES: Record<KanbanColumnId, string> = {
  Receiving: "border-l-4 border-l-column-receiving",
  "Put Away": "border-l-4 border-l-column-putaway",
  Picking: "border-l-4 border-l-column-picking",
  "Pre-Ship Audit": "border-l-4 border-l-column-audit",
  Outbound: "border-l-4 border-l-column-outbound",
};
