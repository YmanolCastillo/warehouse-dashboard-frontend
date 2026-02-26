"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";
import type { HourlyDataPoint, DailyDataPoint } from "../utils/chartData";
import type { OrdersBarChartProps } from "@/shared/types/order";

const COLOR_ORDERS = "#4f46e5";
const COLOR_IN_PROGRESS = "#f59e0b";

export function OrdersBarChart({ data, title }: OrdersBarChartProps) {
  const displayData = data.map((d) => ({
    ...d,
    name: (d as HourlyDataPoint).hour ?? (d as DailyDataPoint).label,
  }));

  return (
    <div
      className="rounded-xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm dark:border-zinc-700/80 dark:bg-zinc-900/90"
      role="region"
      aria-label={title}
    >
      <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {title}
      </h3>
      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={displayData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <XAxis
              dataKey="name"
              tick={{ fontSize: 10 }}
              stroke="#71717a"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 10 }}
              stroke="#71717a"
              tickLine={false}
              axisLine={false}
              width={28}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e4e4e7",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const l = label ?? "";
                return (
                  <div className="rounded-lg border border-zinc-200 bg-white px-3 py-2 shadow-md dark:border-zinc-700 dark:bg-zinc-900">
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {l}
                    </p>
                    {payload.map((p) => (
                      <p
                        key={String(p.dataKey)}
                        className="text-sm text-zinc-600 dark:text-zinc-400"
                      >
                        {p.name}: {String(p.value)}
                      </p>
                    ))}
                  </div>
                );
              }}
              cursor={{ fill: "#a1a1aa", opacity: 0.2 }}
            />
            <Legend
              wrapperStyle={{ fontSize: 11 }}
              formatter={(value) => (
                <span className="text-zinc-600 dark:text-zinc-400">
                  {value}
                </span>
              )}
            />
            <Bar
              dataKey="completed"
              name="Orders"
              stackId="a"
              fill={COLOR_ORDERS}
              radius={[0, 0, 2, 2]}
              maxBarSize={36}
              isAnimationActive
              animationDuration={400}
            >
              {displayData.map((_, i) => (
                <Cell
                  key={i}
                  fill={COLOR_ORDERS}
                  className="transition-opacity hover:opacity-90"
                />
              ))}
            </Bar>
            <Bar
              dataKey="inProgress"
              name="In progress"
              stackId="a"
              fill={COLOR_IN_PROGRESS}
              radius={[0, 0, 2, 2]}
              maxBarSize={36}
              isAnimationActive
              animationDuration={400}
            >
              {displayData.map((_, i) => (
                <Cell
                  key={i}
                  fill={COLOR_IN_PROGRESS}
                  className="transition-opacity hover:opacity-90"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
