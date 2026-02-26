"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getToken } from "../utils/auth-storage";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/login") return;
    if (!getToken()) router.replace("/login");
  }, [pathname, router]);

  if (pathname === "/login") return <>{children}</>;

  if (!getToken())
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-warehouse-operational border-t-transparent" />
      </div>
    );

  return <>{children}</>;
}
