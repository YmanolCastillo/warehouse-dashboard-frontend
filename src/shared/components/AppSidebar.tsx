"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Menu,
  Settings,
} from "lucide-react";
import { getUser } from "@/shared/utils/auth-storage";
import { logout } from "@/shared/utils/logout";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
const NAV_ITEMS = [
  {
    href: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "viewer"] as const,
  },
  { href: "/admin", label: "Admin", icon: Settings, roles: ["admin"] as const },
] as const;

function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const user = getUser();
  const role = user?.role ?? "viewer";

  return (
    <nav className="flex flex-col gap-1" aria-label="Main navigation">
      {NAV_ITEMS.filter((item) =>
        (item.roles as readonly string[]).includes(role),
      ).map((item) => {
        const isActive =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-warehouse-operational/15 text-warehouse-operational"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100",
            )}
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarInner({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <div
      className={cn(
        "flex h-full min-h-0 w-56 flex-col overflow-hidden border-r border-zinc-200/80 bg-white/95 dark:border-zinc-800/80 dark:bg-zinc-900/95",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-zinc-200/80 px-4 py-4 dark:border-zinc-800/80">
        <div className="flex size-5 items-center justify-center rounded-lg bg-warehouse-operational/15">
          <LayoutGrid
            className="size-5 text-warehouse-operational"
            aria-hidden
          />
        </div>
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
          Warehouse
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-3 py-4">
        <NavContent onNavigate={onNavigate} />
      </div>

      <div className="border-t border-zinc-200/80 p-3 dark:border-zinc-800/80">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={() => logout()}
        >
          <LogOut className="size-5" aria-hidden />
          Logout
        </Button>
      </div>
    </div>
  );
}

export function AppSidebarDesktop() {
  return (
    <aside className="hidden h-screen shrink-0 overflow-hidden lg:block lg:sticky lg:top-0">
      <SidebarInner />
    </aside>
  );
}

export function AppSidebarMobile() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu className="size-5" aria-hidden />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0" showClose={true}>
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation menu</SheetTitle>
          </SheetHeader>
          <SidebarInner
            className="h-full w-full border-0 bg-transparent"
            onNavigate={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
