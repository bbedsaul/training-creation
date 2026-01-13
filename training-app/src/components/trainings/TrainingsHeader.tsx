"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button, SearchInput } from "@/components/ui";
import { cn } from "@/utils/cn";

type TrainingsHeaderProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  className?: string;
};

export function TrainingsHeader({
  searchValue,
  onSearchChange,
  className,
}: TrainingsHeaderProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h1 className="text-h1 text-navy-900">Trainings</h1>
        <Link href="/trainings/new">
          <Button size="sm">
            <Plus className="mr-1.5 h-4 w-4" />
            New
          </Button>
        </Link>
      </div>
      <SearchInput
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        onClear={() => onSearchChange("")}
        placeholder="Search trainings..."
      />
    </div>
  );
}
