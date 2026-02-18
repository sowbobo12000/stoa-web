"use client";

import { useState } from "react";
import { Brain, TrendingUp, TrendingDown, Minus, RefreshCw, AlertTriangle, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface AIAnalysisCardProps {
  symbol: string;
}

export function AIAnalysisCard({ symbol }: AIAnalysisCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const analysis = {
    stoaScore: 74,
    breakdown: {
      fundamental: 78,
      technical: 68,
      sentiment: 72,
    },
    summary:
      "Apple continues to demonstrate strong fundamentals with improving services revenue margins. Technical setup is constructive with price above all major moving averages, though RSI is approaching overbought territory.",
    keyPoints: [
      { category: "bullish" as const, text: "Services revenue grew 18% YoY with 72% gross margins" },
      { category: "bullish" as const, text: "iPhone 17 cycle expected to drive upgrade supercycle" },
      { category: "bearish" as const, text: "China revenue declined 4% amid domestic competition" },
      { category: "neutral" as const, text: "Valuation at 32.5x PE is at high end of 5-year range" },
    ],
    risks: [
      "EU DMA and US antitrust scrutiny on App Store",
      "iPhone still represents 52% of revenue",
    ],
    catalysts: [
      "iPhone 17 launch (Sep 2026) with AI capabilities",
      "Services revenue inflection from Apple Intelligence",
    ],
  };

  const scoreColor =
    analysis.stoaScore >= 70
      ? "#00F0FF"
      : analysis.stoaScore >= 40
        ? "#FFB224"
        : "#FF3B7A";

  // SVG circular progress
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = (analysis.stoaScore / 100) * circumference;

  const categoryConfig = {
    bullish: {
      icon: TrendingUp,
      className: "bg-gain/10 text-gain border border-gain/20",
      iconColor: "text-gain",
    },
    bearish: {
      icon: TrendingDown,
      className: "bg-loss/10 text-loss border border-loss/20",
      iconColor: "text-loss",
    },
    neutral: {
      icon: Minus,
      className: "bg-surface-elevated text-text-secondary border border-border",
      iconColor: "text-text-secondary",
    },
  };

  return (
    <div className="glass-card rounded-2xl border-l-2 border-l-primary overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Brain className="h-5 w-5 text-primary" />
            {/* Sparkle glow */}
            <div className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-accent-foreground animate-pulse" />
          </div>
          <h3 className="font-display font-bold text-text-primary">
            Stoa AI
          </h3>
        </div>
        <button
          className="h-8 w-8 flex items-center justify-center rounded-full bg-surface border border-border hover:border-border transition-all"
          onClick={() => {
            setIsLoading(true);
            setTimeout(() => setIsLoading(false), 2000);
          }}
        >
          <RefreshCw
            className={cn("h-3.5 w-3.5 text-text-secondary", isLoading && "animate-spin")}
          />
        </button>
      </div>

      <div className="px-5 pb-5 space-y-5">
        {/* Stoa Score - Circular Progress */}
        <div className="flex flex-col items-center py-2">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              {/* Background circle */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="6"
              />
              {/* Progress circle */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={scoreColor}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - progress}
                className="transition-all duration-1000 ease-out"
                style={{
                  filter: `drop-shadow(0 0 8px ${scoreColor}40)`,
                }}
              />
              {/* Gradient overlay */}
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6C5CE7" />
                  <stop offset="100%" stopColor="#A29BFE" />
                </linearGradient>
              </defs>
            </svg>
            {/* Center score */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-2xl font-bold text-text-primary">
                {analysis.stoaScore}
              </span>
              <span className="text-[10px] text-text-tertiary mt-0.5">Score</span>
            </div>
          </div>

          {/* Breakdown */}
          <div className="flex justify-center gap-6 mt-3">
            {Object.entries(analysis.breakdown).map(([key, value]) => (
              <div key={key} className="text-center">
                <span className="text-sm font-semibold font-mono text-text-primary">
                  {value}
                </span>
                <p className="text-[10px] text-text-tertiary capitalize mt-0.5">
                  {key}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <p className="text-sm text-text-secondary leading-relaxed">
          {analysis.summary}
        </p>

        {/* Key Points */}
        <div className="space-y-2">
          <h4 className="text-xs uppercase tracking-widest text-text-tertiary font-medium">
            Key Points
          </h4>
          {analysis.keyPoints.map((point, i) => {
            const config = categoryConfig[point.category];
            const Icon = config.icon;
            return (
              <div
                key={i}
                className={cn(
                  "flex items-start gap-2.5 rounded-xl px-3 py-2.5",
                  config.className
                )}
              >
                <Icon className={cn("h-3.5 w-3.5 mt-0.5 flex-shrink-0", config.iconColor)} />
                <span className="text-xs leading-relaxed">{point.text}</span>
              </div>
            );
          })}
        </div>

        {/* Risks sub-card */}
        <div className="bg-surface rounded-xl border border-border border-l-2 border-l-loss p-4 space-y-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-3.5 w-3.5 text-loss" />
            <h4 className="text-xs uppercase tracking-widest text-text-tertiary font-medium">
              Risks
            </h4>
          </div>
          <ul className="space-y-1.5">
            {analysis.risks.map((risk, i) => (
              <li key={i} className="text-xs text-text-secondary flex items-start gap-2">
                <span className="text-loss mt-0.5 text-[10px]">--</span>
                {risk}
              </li>
            ))}
          </ul>
        </div>

        {/* Catalysts sub-card */}
        <div className="bg-surface rounded-xl border border-border border-l-2 border-l-gain p-4 space-y-2">
          <div className="flex items-center gap-2">
            <Zap className="h-3.5 w-3.5 text-gain" />
            <h4 className="text-xs uppercase tracking-widest text-text-tertiary font-medium">
              Catalysts
            </h4>
          </div>
          <ul className="space-y-1.5">
            {analysis.catalysts.map((catalyst, i) => (
              <li key={i} className="text-xs text-text-secondary flex items-start gap-2">
                <span className="text-gain mt-0.5 text-[10px]">+</span>
                {catalyst}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <p className="text-xs text-text-tertiary">
          Updated 2h ago
        </p>
      </div>
    </div>
  );
}
