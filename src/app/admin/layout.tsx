import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Operations Dashboard",
  description: "Administration interface for orders and shipments.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
