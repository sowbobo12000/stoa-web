"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
}

const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  ({ checked = false, onCheckedChange, label, className, disabled, ...props }, ref) => {
    return (
      <label
        className={cn(
          "inline-flex items-center gap-2.5 cursor-pointer",
          disabled && "cursor-not-allowed opacity-40",
          className
        )}
      >
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={checked}
          disabled={disabled}
          className={cn(
            "relative inline-flex h-6 w-11 shrink-0 rounded-full",
            "border-2 border-transparent",
            "transition-all duration-200 ease-out",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            checked
              ? "bg-gradient-to-r from-[#6C5CE7] to-[#8B5CF6] shadow-[0_0_12px_rgba(108,92,231,0.3)]"
              : "bg-surface-elevated"
          )}
          onClick={() => onCheckedChange?.(!checked)}
          {...props}
        >
          <span
            className={cn(
              "pointer-events-none block h-5 w-5 rounded-full shadow-lg ring-0",
              "transition-all duration-200 ease-out",
              checked
                ? "translate-x-5 bg-white"
                : "translate-x-0 bg-text-tertiary"
            )}
          />
        </button>
        {label && (
          <span className="text-sm text-text-primary">{label}</span>
        )}
      </label>
    );
  }
);
Switch.displayName = "Switch";

export { Switch };
