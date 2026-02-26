"use client";

import { getUser } from "../utils/auth-storage";

export function AdminOnly({ children }: { children: React.ReactNode }) {
  const user = getUser();
  if (user?.role !== "admin") return null;
  return <>{children}</>;
}
