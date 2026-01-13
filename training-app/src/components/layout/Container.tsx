import { cn } from "@/utils/cn";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
};

const maxWidthClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: "max-w-full",
};

export function Container({
  children,
  className,
  maxWidth = "full",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4",
        maxWidthClasses[maxWidth],
        className
      )}
    >
      {children}
    </div>
  );
}
