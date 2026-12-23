"use client";

import React from "react";
import Logo from "./Logo";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { usePathname } from "next/navigation";
import { routes } from "@/lib/data";
import UserAvailableCreditsBadge from "./UserAvailableCreditsBadge";

function DesktopSidebar() {
  const pathname = usePathname();

  // const activeRoute =
  //   routes.find(
  //     (route) => route.href.length > 0 && pathname.includes(route.href)
  //   ) || routes[0];

  return (
    <aside className="relative hidden h-screen w-[260px] min-w-[260px] max-w-[260px] flex-col overflow-hidden border-r bg-primary/[0.03] text-muted-foreground dark:bg-secondary/20 md:flex">
      <div className="flex h-[60px] items-center justify-center border-b px-4">
        <Logo fontSize="text-xl" iconSize={18} />
      </div>
      <div className="px-3 pb-2 pt-4">
        <p className="mb-1.5 px-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Credits Balance
        </p>
        <UserAvailableCreditsBadge />
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {routes.map((route) => {
          const isActive =
            pathname === route.href || pathname.startsWith(`${route.href}/`);
          return (
            <Link
              key={route.href}
              href={route.href}
              className={buttonVariants({
                variant: isActive ? "sidebarActiveitem" : "sidebarItem",
              })}
            >
              <route.icon size={18} />
              {route.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export default DesktopSidebar;
