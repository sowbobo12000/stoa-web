"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface SentimentBadgeProps {
  sentiment: "positive" | "negative" | "neutral";
  score?: number;
  showLabel?: boolean;
  glow?: boolean;
}

const sentimentConfig = {
  positive: {
    label: "Bullish",
    icon: TrendingUp,
    className: "bg-gain/10 text-gain border border-gain/20",
    glowClassName: "shadow-[0_0_12px_rgba(0,240,255,0.12)]",
  },
  negative: {
    label: "Bearish",
    icon: TrendingDown,
    className: "bg-loss/10 text-loss border border-loss/20",
    glowClassName: "shadow-[0_0_12px_rgba(255,59,122,0.12)]",
  },
  neutral: {
    label: "Neutral",
    icon: Minus,
    className: "bg-surface-elevated text-text-secondary border border-border",
    glowClassName: "",
  },
};

export function SentimentBadge({
  sentiment,
  score,
  showLabel = true,
  glow = false,
}: SentimentBadgeProps) {
  const config = sentimentConfig[sentiment];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        config.className,
        glow && config.glowClassName
      )}
    >
      <Icon className="h-3 w-3" />
      {showLabel && <span>{config.label}</span>}
      {score !== undefined && (
        <span className="font-mono ml-0.5">
          {(score * 100).toFixed(0)}%
        </span>
      )}
    </span>
  );
}
