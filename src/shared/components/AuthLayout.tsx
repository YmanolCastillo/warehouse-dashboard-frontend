"use client";

import { usePathname } from "next/navigation";
import { AuthGuard } from "./AuthGuard";
import { RealtimeProvider } from "../context";
import { AppShell } from "./AppShell";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AuthGuard>
      {pathname === "/login" ? (
        children
      ) : (
        <RealtimeProvider>
          <AppShell>{children}</AppShell>
        </RealtimeProvider>
      )}
    </AuthGuard>
  );
}
