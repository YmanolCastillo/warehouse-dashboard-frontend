"use client";

import { useMemo } from "react";
import { useRealtimeData } from "@/shared/context";
import { computeKpisFromData } from "../utils/computeKpis";
import {
  getOrdersByHourToday,
  getOrdersByDayPast30,
  getUnfulfilledCount,
  getReturnsToProcess,
  getLastPeriodComparison,
  getOrdersAndUnitsPast30,
} from "../utils/chartData";
import { OrdersBarChart } from "./OrdersBarChart";
import { ProcessingCard } from "./ProcessingCard";
import { SummaryCard } from "./SummaryCard";

export function ChartsSection() {
  const { orders, shipments } = useRealtimeData();

  const kpis = useMemo(
    () => computeKpisFromData(orders, shipments),
    [orders, shipments],
  );

  const hourlyData = useMemo(() => getOrdersByHourToday(orders), [orders]);

  const dailyData = useMemo(() => getOrdersByDayPast30(orders), [orders]);

  const unfulfilled = useMemo(() => getUnfulfilledCount(orders), [orders]);

  const returnsToProcess = useMemo(
    () => getReturnsToProcess(shipments),
    [shipments],
  );

  const todayComparison = useMemo(
    () => getLastPeriodComparison(orders, "day"),
    [orders],
  );

  const monthComparison = useMemo(
    () => getLastPeriodComparison(orders, "month"),
    [orders],
  );

  const past30 = useMemo(() => getOrdersAndUnitsPast30(orders), [orders]);

  const todayUnits = useMemo(() => {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    return orders
      .filter((o) => new Date(o.createdAt) >= todayStart)
      .reduce((s, o) => s + o.units, 0);
  }, [orders]);

  return (
    <section
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      aria-label="Charts and indicators"
    >
      <SummaryCard
        title="Today"
        orders={kpis.totalOrdersToday}
        ordersLabel="orders"
        secondaryValue={`${todayUnits} units`}
        secondaryLabel="Units"
        comparison={todayComparison}
      />
      <OrdersBarChart
        data={hourlyData}
        title="Orders today (by hour)"
        xKey="hour"
      />
      <ProcessingCard
        unfulfilledCount={unfulfilled}
        percentOnTime={kpis.percentOnTime}
        returnsToProcess={returnsToProcess}
      />
      <SummaryCard
        title="Last 30 days"
        orders={past30.count}
        ordersLabel="orders"
        secondaryValue={`${past30.units} units`}
        secondaryLabel="Units"
        comparison={monthComparison}
      />
      <OrdersBarChart data={dailyData} title="Orders this month" xKey="label" />
    </section>
  );
}
