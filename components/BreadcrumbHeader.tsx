"use client";
import { usePathname } from "next/navigation";
import React, { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import MobileSidebar from "./MobileSidebar";

function BreadcrumbHeader() {
  const pathname = usePathname();
  const segments = pathname?.split("/").filter(Boolean) ?? [];

  return (
    <div className="flex items-center gap-2">
      <MobileSidebar />
      <Breadcrumb>
        <BreadcrumbList>
          {segments.length === 0 ? (
            <BreadcrumbItem>
              <BreadcrumbLink className="capitalize" href="/home">
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
          ) : (
            segments.map((segment, index) => {
              const href = `/${segments.slice(0, index + 1).join("/")}`;
              const isLast = index === segments.length - 1;
              return (
                <Fragment key={href}>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      className={
                        isLast
                          ? "capitalize font-medium text-foreground"
                          : "capitalize"
                      }
                      href={href}
                    >
                      {segment}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  {!isLast && <BreadcrumbSeparator />}
                </Fragment>
              );
            })
          )}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}

export default BreadcrumbHeader;
