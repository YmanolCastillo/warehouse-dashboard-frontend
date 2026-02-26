"use client";

import { DashboardContent } from "@/features/dashboard/components/DashboardContent";
import { DashboardErrorBoundary } from "@/shared/components/DashboardErrorBoundary";

export default function DashboardPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.4] dark:opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgb(0 0 0 / 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(0 0 0 / 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
        aria-hidden
      />

      <div className="relative z-10 flex flex-1 flex-col gap-6 p-4 sm:p-6 lg:gap-8">
        <DashboardErrorBoundary>
          <DashboardContent />
        </DashboardErrorBoundary>
      </div>
    </div>
  );
}
