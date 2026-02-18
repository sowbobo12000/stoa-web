"use client";

import { useState, type ReactNode, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, "content"> {
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  delayMs?: number;
}

function Tooltip({
  content,
  children,
  side = "top",
  delayMs = 200,
  className,
  ...props
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    const id = setTimeout(() => setVisible(true), delayMs);
    setTimeoutId(id);
  };

  const hide = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setVisible(false);
  };

  const sideClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  const slideAnimations = {
    top: "animate-[slide-down_0.15s_ease-out]",
    bottom: "animate-[slide-up_0.15s_ease-out]",
    left: "animate-[fade-in_0.15s_ease-out]",
    right: "animate-[fade-in_0.15s_ease-out]",
  };

  return (
    <div
      className={cn("relative inline-flex", className)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      {...props}
    >
      {children}
      {visible && (
        <div
          className={cn(
            "absolute z-50 max-w-xs whitespace-nowrap",
            "rounded-lg px-3 py-1.5",
            "bg-surface-elevated backdrop-blur-xl",
            "border border-border",
            "text-xs text-text-primary",
            "shadow-[0_8px_24px_rgba(0,0,0,0.3)]",
            sideClasses[side],
            slideAnimations[side]
          )}
          role="tooltip"
        >
          {content}
        </div>
      )}
    </div>
  );
}

export { Tooltip };
