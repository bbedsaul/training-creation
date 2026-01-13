"use client";

import { cn } from "@/utils/cn";

type MobileHeaderProps = {
  title: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
  className?: string;
};

export function MobileHeader({
  title,
  leftAction,
  rightAction,
  className,
}: MobileHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-14 items-center justify-between border-b border-neutral-200 bg-white px-4",
        className
      )}
    >
      <div className="flex min-w-[40px] items-center">{leftAction}</div>
      <h1 className="text-h3 text-navy-900">{title}</h1>
      <div className="flex min-w-[40px] items-center justify-end">
        {rightAction}
      </div>
    </header>
  );
}
