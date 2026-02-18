"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown, Check } from "lucide-react";

interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  className?: string;
  disabled?: boolean;
}

function Select({
  options,
  value,
  onValueChange,
  placeholder = "Select...",
  label,
  className,
  disabled,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((o) => o.value === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={cn("space-y-2", className)} ref={ref}>
      {label && (
        <label className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          className={cn(
            "flex h-11 w-full items-center justify-between",
            "rounded-xl px-4 py-2 text-sm",
            "bg-surface backdrop-blur-sm",
            "border border-border",
            "transition-all duration-200 ease-out",
            "focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20",
            "focus:shadow-[0_0_20px_rgba(108,92,231,0.1)]",
            disabled && "cursor-not-allowed opacity-40",
            selectedOption ? "text-text-primary" : "text-text-tertiary"
          )}
          onClick={() => !disabled && setOpen(!open)}
          disabled={disabled}
        >
          <span>{selectedOption?.label || placeholder}</span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-text-tertiary transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>

        {open && (
          <div
            className={cn(
              "absolute z-50 mt-2 w-full overflow-hidden",
              "rounded-xl",
              "bg-[var(--color-dropdown-bg)] backdrop-blur-xl",
              "border border-border",
              "shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_16px_40px_rgba(0,0,0,0.4)]",
              "animate-[scale-in_0.15s_ease-out]",
              "origin-top"
            )}
          >
            <div className="max-h-60 overflow-auto py-1">
              {options.map((option) => (
                <button
                  key={option.value}
                  className={cn(
                    "flex w-full items-center justify-between",
                    "px-4 py-2.5 text-sm text-text-primary",
                    "transition-all duration-150",
                    "hover:bg-surface-elevated",
                    option.value === value && "bg-[#6C5CE7]/10 text-accent-foreground"
                  )}
                  onClick={() => {
                    onValueChange?.(option.value);
                    setOpen(false);
                  }}
                >
                  <span>{option.label}</span>
                  {option.value === value && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export { Select, type SelectOption };
