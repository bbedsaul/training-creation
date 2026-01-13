"use client";

import { cn } from "@/utils/cn";

type EditorLayoutProps = {
  header: React.ReactNode;
  actionBar: React.ReactNode;
  moduleTree: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export function EditorLayout({
  header,
  actionBar,
  moduleTree,
  children,
  className,
}: EditorLayoutProps) {
  return (
    <div className={cn("flex flex-col h-full", className)}>
      {/* Header section */}
      <div className="flex-shrink-0 px-4 pt-4 md:px-6 md:pt-6">
        {header}
      </div>

      {/* Action bar */}
      <div className="flex-shrink-0 px-4 py-4 md:px-6">
        {actionBar}
      </div>

      {/* Main content area */}
      <div className="flex-1 overflow-hidden px-4 pb-4 md:px-6 md:pb-6">
        <div className="flex h-full gap-6">
          {/* Module tree sidebar (scrollable) */}
          <div className="w-full overflow-y-auto lg:w-96 lg:flex-shrink-0">
            <div className="rounded-md border border-neutral-200 bg-white p-4 shadow-subtle">
              {moduleTree}
            </div>
          </div>

          {/* Main editor panel (visible on larger screens) */}
          <div className="hidden flex-1 overflow-y-auto lg:block">
            {children || (
              <div className="flex h-full items-center justify-center rounded-md border-2 border-dashed border-neutral-200 bg-neutral-50">
                <p className="text-body text-neutral-400">
                  Select a task to edit its content
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
