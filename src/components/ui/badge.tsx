import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

const badgeVariants = cva(
  [
    "inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold",
    "transition-all duration-200",
    "border",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "bg-[#6C5CE7]/15 text-accent-foreground",
          "border-[#6C5CE7]/20",
          "shadow-[0_0_12px_rgba(108,92,231,0.08)]",
        ].join(" "),
        positive: [
          "bg-[#00F0FF]/10 text-gain",
          "border-[#00F0FF]/20",
          "shadow-[0_0_12px_rgba(0,240,255,0.08)]",
        ].join(" "),
        negative: [
          "bg-[#FF3B7A]/10 text-destructive",
          "border-[#FF3B7A]/20",
          "shadow-[0_0_12px_rgba(255,59,122,0.08)]",
        ].join(" "),
        warning: [
          "bg-[#FFB224]/10 text-warning",
          "border-[#FFB224]/20",
          "shadow-[0_0_12px_rgba(255,178,36,0.08)]",
        ].join(" "),
        outline: [
          "bg-surface backdrop-blur-sm",
          "border-border",
          "text-text-primary",
        ].join(" "),
        muted: [
          "bg-surface-elevated",
          "border-border",
          "text-text-tertiary",
        ].join(" "),
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
