"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRealtimeData } from "@/shared/context";
import { fetchMetrics } from "@/shared/api";
import { computeKpisFromData } from "../utils/computeKpis";
import { KPI_CARDS } from "../constants";

export function KpiBar() {
  const { orders, shipments } = useRealtimeData();
  const [backendMetrics, setBackendMetrics] = useState<
    import("@/shared/types/kpis").Kpis | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [apiFailed, setApiFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchMetrics()
      .then((data) => {
        if (!cancelled) setBackendMetrics(data);
      })
      .catch((err) => {
        if (!cancelled) {
          toast.error(err instanceof Error ? err.message : "No data available");
          setApiFailed(true);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const kpis =
    backendMetrics && !apiFailed
      ? backendMetrics
      : computeKpisFromData(orders, shipments);

  if (loading && !backendMetrics && !apiFailed) {
    return (
      <section
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
        aria-label="Performance indicators"
      >
        {KPI_CARDS.map(({ key }, i) => (
          <div
            key={key}
            className="h-28 animate-pulse rounded-xl border border-zinc-200/60 bg-white/60 dark:border-zinc-700/60 dark:bg-zinc-900/40"
            style={{ animationDelay: `${i * 75}ms` }}
            aria-hidden
          />
        ))}
      </section>
    );
  }

  return (
    <section
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
      aria-label="Performance indicators"
    >
      <h2 className="sr-only">High-level indicators</h2>
      {KPI_CARDS.map(({ key, label, suffix, icon: Icon }) => {
        const rawValue = kpis[key];
        const showNa =
          !backendMetrics &&
          apiFailed &&
          orders.length === 0 &&
          shipments.length === 0;
        const value = showNa ? "N/A" : `${rawValue ?? 0}${suffix ?? ""}`;
        const isPercent = key === "percentOnTime";
        const percentNum =
          isPercent && typeof rawValue === "number" ? rawValue : 0;

        return (
          <div
            key={key}
            className="group rounded-xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm transition-all duration-300 hover:border-warehouse-operational/30 hover:shadow-md dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:hover:border-warehouse-operational/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {label}
                </p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                  {value}
                </p>
              </div>
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-warehouse-operational/10 text-warehouse-operational transition-colors duration-200 group-hover:bg-warehouse-operational/20">
                <Icon className="size-5" aria-hidden />
              </div>
            </div>
            {isPercent && !showNa && (
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                <div
                  className="h-full rounded-full bg-warehouse-operational transition-all duration-500"
                  style={{ width: `${Math.min(100, percentNum)}%` }}
                />
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
