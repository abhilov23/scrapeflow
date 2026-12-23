"use client";

import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { headerRoutes } from "@/lib/data";
import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const scrollIntoView = (href: string) => {
    const element = document.getElementById(href.substring(1));
    setIsMobileOpen(false);
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0C0A09]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-5 md:px-10">
        <Logo fontSize="text-xl" iconSize={18} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {headerRoutes.map((route) =>
            route.button ? (
              <Button key={route.href} asChild size="sm" className="px-4">
                <Link href={route.href}>{route.title}</Link>
              </Button>
            ) : (
              <button
                type="button"
                key={route.href}
                onClick={() => scrollIntoView(route.href)}
                className="text-sm font-medium text-neutral-300 transition-colors hover:text-white"
              >
                {route.title}
              </button>
            )
          )}
        </nav>

        {/* Mobile trigger */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-neutral-200 transition-colors hover:bg-white/5 md:hidden"
        >
          {isMobileOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="border-t border-white/10 bg-[#0C0A09]/95 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {headerRoutes.map((route) =>
              route.button ? (
                <Button key={route.href} asChild className="mt-1 w-full">
                  <Link href={route.href} onClick={() => setIsMobileOpen(false)}>
                    {route.title}
                  </Link>
                </Button>
              ) : (
                <button
                  type="button"
                  key={route.href}
                  onClick={() => scrollIntoView(route.href)}
                  className="py-2 text-left text-sm font-medium text-neutral-300 transition-colors hover:text-white"
                >
                  {route.title}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
