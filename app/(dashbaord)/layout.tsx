import BreadcrumbHeader from "@/components/BreadcrumbHeader";
import DesktopSidebar from "@/components/DesktopSidebar";
import { ModeToggle } from "@/components/ThemeToggle";
import { SignedIn, UserButton } from "@clerk/nextjs";
import React from "react";

function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-background">
      <DesktopSidebar />
      <div className="flex min-w-0 flex-1 flex-col max-h-screen">
        <header className="sticky top-0 z-30 flex h-[60px] shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur md:px-8">
          <BreadcrumbHeader />
          <div className="flex items-center gap-3">
            <ModeToggle />
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <div className="container max-w-6xl px-4 py-6 text-accent-foreground md:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default layout;
