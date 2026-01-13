"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/utils/cn";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  className?: string;
};

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav
      className={cn("hidden items-center gap-1 text-small md:flex", className)}
      aria-label="Breadcrumb"
    >
      <Link
        href="/"
        className="text-neutral-400 transition-colors hover:text-primary"
        aria-label="Home"
      >
        <Home className="h-4 w-4" />
      </Link>

      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-1">
          <ChevronRight className="h-4 w-4 text-neutral-300" />
          {item.href ? (
            <Link
              href={item.href}
              className="text-neutral-400 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-navy-900">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
