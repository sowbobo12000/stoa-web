import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  maxHeight?: string;
}

const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, maxHeight = "100%", children, style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative overflow-auto",
        "[&::-webkit-scrollbar]:w-[3px]",
        "[&::-webkit-scrollbar-track]:bg-transparent",
        "[&::-webkit-scrollbar-thumb]:rounded-full",
        "[&::-webkit-scrollbar-thumb]:bg-primary/30",
        "[&::-webkit-scrollbar-thumb:hover]:bg-primary/50",
        className
      )}
      style={{
        maxHeight,
        scrollbarWidth: "thin",
        scrollbarColor: "rgba(108,92,231,0.3) transparent",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
);
ScrollArea.displayName = "ScrollArea";

export { ScrollArea };
