import type { Order } from "@/shared/types/order";
import type { Shipment } from "@/shared/types/shipment";

export interface HourlyDataPoint {
  hour: string;
  orders: number;
  completed: number; // Outbound
  inProgress: number; // Rest
}

export interface DailyDataPoint {
  date: string;
  label: string;
  orders: number;
  completed: number;
  inProgress: number;
}

export function getOrdersByHourToday(orders: Order[]): HourlyDataPoint[] {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayOrders = orders.filter((o) => new Date(o.createdAt) >= todayStart);

  const buckets: Record<number, { orders: number; completed: number; inProgress: number }> = {};
  for (let h = 0; h < 24; h++) {
    buckets[h] = { orders: 0, completed: 0, inProgress: 0 };
  }

  for (const o of todayOrders) {
    const d = new Date(o.createdAt);
    const h = d.getHours();
    if (!buckets[h]) buckets[h] = { orders: 0, completed: 0, inProgress: 0 };
    buckets[h].orders += 1;
    if (o.status === "Outbound") {
      buckets[h].completed += 1;
    } else {
      buckets[h].inProgress += 1;
    }
  }

  return Array.from({ length: 24 }, (_, i) => ({
    hour: `${String(i).padStart(2, "0")}:00`,
    orders: buckets[i]?.orders ?? 0,
    completed: buckets[i]?.completed ?? 0,
    inProgress: buckets[i]?.inProgress ?? 0,
  }));
}

export function getOrdersByDayPast30(orders: Order[]): DailyDataPoint[] {
  const now = new Date();
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const filtered = orders.filter((o) => {
    const d = new Date(o.createdAt);
    return d >= thirtyDaysAgo && d <= now;
  });

  const buckets: Record<
    string,
    { orders: number; completed: number; inProgress: number }
  > = {};

  for (let i = 0; i < 30; i++) {
    const d = new Date(thirtyDaysAgo);
    d.setDate(d.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    buckets[key] = { orders: 0, completed: 0, inProgress: 0 };
  }

  for (const o of filtered) {
    const key = new Date(o.createdAt).toISOString().slice(0, 10);
    if (!buckets[key]) {
      buckets[key] = { orders: 0, completed: 0, inProgress: 0 };
    }
    buckets[key].orders += 1;
    if (o.status === "Outbound") {
      buckets[key].completed += 1;
    } else {
      buckets[key].inProgress += 1;
    }
  }

  return Object.entries(buckets)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, v]) => {
      const d = new Date(date);
      const label = `${d.getDate()} ${["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"][d.getMonth()]}`;
      return {
        date,
        label,
        orders: v.orders,
        completed: v.completed,
        inProgress: v.inProgress,
      };
    });
}

export function getUnfulfilledCount(orders: Order[]): number {
  return orders.filter((o) => o.status !== "Outbound").length;
}

export function getReturnsToProcess(shipments: Shipment[]): number {
  return shipments.filter((s) => s.status !== "Unloading").length;
}

export function getLastPeriodComparison(
  orders: Order[],
  period: "day" | "month"
): { diff: number; label: string; trend: "up" | "down" | "same" } {
  const now = new Date();
  const currentEnd = new Date(now);
  const currentStart =
    period === "day"
      ? new Date(now.getFullYear(), now.getMonth(), now.getDate())
      : new Date(now.getFullYear(), now.getMonth(), 1);
  const lastEnd = new Date(currentStart);
  lastEnd.setDate(lastEnd.getDate() - 1);
  const lastStart =
    period === "day"
      ? new Date(lastEnd.getFullYear(), lastEnd.getMonth(), lastEnd.getDate())
      : new Date(lastEnd.getFullYear(), lastEnd.getMonth(), 1);

  const currentCount = orders.filter((o) => {
    const d = new Date(o.createdAt);
    return d >= currentStart && d <= currentEnd;
  }).length;

  const lastCount = orders.filter((o) => {
    const d = new Date(o.createdAt);
    return d >= lastStart && d <= lastEnd;
  }).length;

  const diff = currentCount - lastCount;
  const label =
    period === "day"
      ? "vs mismo día semana pasada"
      : "vs mes anterior";
  return {
    diff: Math.abs(diff),
    label,
    trend: diff > 0 ? "up" : diff < 0 ? "down" : "same",
  };
}

export function getOrdersAndUnitsPast30(orders: Order[]): {
  count: number;
  units: number;
} {
  const now = new Date();
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const filtered = orders.filter((o) => {
    const d = new Date(o.createdAt);
    return d >= thirtyDaysAgo && d <= now;
  });

  return {
    count: filtered.length,
    units: filtered.reduce((s, o) => s + o.units, 0),
  };
}
