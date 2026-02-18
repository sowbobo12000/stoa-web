"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-medium uppercase tracking-wider text-text-tertiary"
          >
            {label}
          </label>
        )}
        <input
          type={type}
          id={inputId}
          className={cn(
            "flex h-11 w-full rounded-xl",
            "bg-surface backdrop-blur-sm",
            "border border-border",
            "px-4 py-2 text-sm text-text-primary",
            "placeholder:text-text-tertiary",
            "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-text-primary",
            "transition-all duration-200 ease-out",
            "focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20",
            "focus:shadow-[0_0_20px_rgba(108,92,231,0.1)]",
            "disabled:cursor-not-allowed disabled:opacity-40",
            error && "border-destructive focus:ring-destructive/20 focus:border-destructive",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="text-xs text-destructive font-medium">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
