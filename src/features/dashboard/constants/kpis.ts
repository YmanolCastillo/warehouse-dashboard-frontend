import type { LucideIcon } from "lucide-react";
import type { Kpis } from "@/shared/types/kpis";
import { ClipboardList, Package, Palette, Timer } from "lucide-react";

export const KPI_CARDS: {
  key: keyof Kpis;
  label: string;
  suffix?: string;
  icon: LucideIcon;
}[] = [
  { key: "totalOrdersToday", label: "Orders (today)", icon: ClipboardList },
  { key: "totalUnits", label: "Total units", icon: Package },
  { key: "totalPallets", label: "Total pallets", icon: Palette },
  { key: "percentOnTime", label: "% on-time", suffix: "%", icon: Timer },
];
