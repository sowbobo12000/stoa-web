"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium",
    "transition-all duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-40",
    "active:scale-[0.98]",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-gradient-to-r from-[#6C5CE7] to-[#8B5CF6] text-white",
          "shadow-[0_0_20px_rgba(108,92,231,0.15)]",
          "hover:shadow-[0_0_30px_rgba(108,92,231,0.3)]",
          "hover:brightness-110",
        ].join(" "),
        secondary: [
          "bg-surface backdrop-blur-xl",
          "border border-border",
          "text-text-primary",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
          "hover:border-[rgba(255,255,255,0.2)]",
          "hover:bg-surface-elevated",
        ].join(" "),
        ghost: [
          "text-text-primary",
          "hover:bg-surface",
          "hover:backdrop-blur-xl",
        ].join(" "),
        destructive: [
          "bg-destructive text-white",
          "shadow-[0_0_20px_rgba(255,59,122,0.15)]",
          "hover:shadow-[0_0_30px_rgba(255,59,122,0.3)]",
          "hover:brightness-110",
        ].join(" "),
        outline: [
          "bg-transparent border border-border",
          "text-text-primary",
          "hover:bg-surface",
          "hover:backdrop-blur-xl",
          "hover:border-[rgba(255,255,255,0.2)]",
        ].join(" "),
        link: "text-primary underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-xl",
        md: "h-10 px-4 py-2",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, isLoading, children, disabled, ...props },
    ref
  ) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <span className="mr-2 h-4 w-4 animate-[spin_1s_linear_infinite] rounded-full border-2 border-primary-light border-t-transparent" />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
