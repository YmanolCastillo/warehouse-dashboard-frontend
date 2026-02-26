"use client";

import { AppSidebarDesktop, AppSidebarMobile } from "./AppSidebar";
import { ConnectionIndicator } from "@/features/dashboard/components/ConnectionIndicator";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-100 dark:bg-zinc-950">
      <AppSidebarDesktop />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 h-14 flex items-center justify-between gap-3 border-b border-zinc-200/80 bg-white/80 px-4 py-2.5 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/80 sm:px-6">
          <AppSidebarMobile />
          <ConnectionIndicator />
        </header>

        <main className="relative flex-1">{children}</main>
      </div>
    </div>
  );
}
