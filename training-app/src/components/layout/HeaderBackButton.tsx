"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/utils/cn";

type HeaderBackButtonProps = {
  href?: string;
  className?: string;
};

export function HeaderBackButton({ href, className }: HeaderBackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href);
    } else {
      router.back();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full text-neutral-700",
        "transition-colors hover:bg-neutral-100 active:bg-neutral-200",
        className
      )}
      aria-label="Go back"
    >
      <ChevronLeft className="h-6 w-6" />
    </button>
  );
}
