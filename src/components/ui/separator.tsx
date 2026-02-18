import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

function Separator({
  orientation = "horizontal",
  className,
  ...props
}: SeparatorProps) {
  return (
    <div
      role="separator"
      className={cn(
        "shrink-0",
        orientation === "horizontal"
          ? "h-px w-full bg-gradient-to-r from-transparent via-border to-transparent"
          : "h-full w-px bg-gradient-to-b from-transparent via-border to-transparent",
        className
      )}
      {...props}
    />
  );
}

export { Separator };
