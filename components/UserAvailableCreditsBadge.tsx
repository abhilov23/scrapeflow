"use client";

import { getAvailableCredits } from "@/actions/billings";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { Coins, Loader2 } from "lucide-react";
import Link from "next/link";
import React from "react";
import ReactCountUpWrapper from "./ReactCountUpWrapper";
import { buttonVariants } from "./ui/button";

function UserAvailableCreditsBadge() {
  const query = useQuery({
    queryKey: ["userAvailableCredits"],
    queryFn: () => getAvailableCredits(),
    refetchInterval: 30 * 1000,
  });

  return (
    <Link
      href={"/billing"}
      className={cn(
        "w-full justify-between px-3 font-medium transition-colors hover:border-primary/40",
        buttonVariants({
          variant: "outline",
        })
      )}
    >
      <span className="flex items-center gap-2">
        <Coins size={16} className="text-primary" />
        <span className="text-sm font-semibold tabular-nums text-foreground">
          {query.isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          {!query.isLoading && query.data !== undefined && query.data >= 0 && (
            <ReactCountUpWrapper value={query.data} />
          )}
          {!query.isLoading && (query.data === undefined || query.data < 0) && "-"}
        </span>
      </span>
      <span className="text-xs text-muted-foreground">credits</span>
    </Link>
  );
}

export default UserAvailableCreditsBadge;
