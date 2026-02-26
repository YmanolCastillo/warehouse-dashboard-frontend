"use client";

import { useRealtimeData } from "@/shared/context";
import { LoadingSpinner, ErrorState } from "@/shared/components";
import { ChartsSection } from "./ChartsSection";
import { KpiBar } from "./KpiBar";
import { KanbanBoard } from "./KanbanBoard";

export function DashboardContent() {
  const { isLoading, error, refetch } = useRealtimeData();

  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col gap-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-xl border border-zinc-200/60 bg-white/60 dark:border-zinc-700/60 dark:bg-zinc-900/40"
              style={{ animationDelay: `${i * 100}ms` }}
              aria-hidden
            />
          ))}
        </div>
        <div className="flex flex-1 items-center justify-center py-16">
          <div className="flex flex-col items-center gap-4">
            <LoadingSpinner size="lg" ariaLabel="Loading warehouse data" />
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Connecting to warehouse...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-1 items-center justify-center p-6">
        <ErrorState
          message={error.message}
          onRetry={refetch}
          title="Error loading data"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-6 animate-in fade-in duration-500 lg:gap-8">
      <ChartsSection />
      <KpiBar />
      <KanbanBoard />
    </div>
  );
}
