"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { getStock } from "@/lib/api/stocks";

interface KeyStatsProps {
  symbol: string;
}

function formatLargeNumber(n: number): string {
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  return n.toLocaleString();
}

export function KeyStats({ symbol }: KeyStatsProps) {
  const [stats, setStats] = useState<{ label: string; value: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const stock = await getStock(symbol);
        if (stock) {
          setStats([
            { label: "Market Cap", value: formatLargeNumber(stock.market_cap) },
            { label: "P/E Ratio", value: stock.pe_ratio?.toFixed(1) ?? "—" },
            { label: "52W High", value: `$${stock["52w_high"]?.toFixed(2) ?? "—"}` },
            { label: "52W Low", value: `$${stock["52w_low"]?.toFixed(2) ?? "—"}` },
            { label: "Volume (10D)", value: formatLargeNumber(stock.avg_volume_10d ?? 0) },
            { label: "Avg Volume (90D)", value: formatLargeNumber(stock.avg_volume_90d ?? 0) },
            { label: "Dividend Yield", value: stock.dividend_yield ? `${(stock.dividend_yield * 100).toFixed(2)}%` : "—" },
            { label: "Beta", value: stock.beta?.toFixed(2) ?? "—" },
            { label: "Forward P/E", value: stock.forward_pe?.toFixed(1) ?? "—" },
            { label: "PEG Ratio", value: stock.peg_ratio?.toFixed(2) ?? "—" },
          ]);
        }
      } catch (e) {
        // Fallback to defaults
        setStats([
          { label: "Market Cap", value: "—" },
          { label: "P/E Ratio", value: "—" },
          { label: "52W High", value: "—" },
          { label: "52W Low", value: "—" },
          { label: "Volume", value: "—" },
          { label: "Avg Volume", value: "—" },
          { label: "Dividend Yield", value: "—" },
          { label: "Beta", value: "—" },
        ]);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, [symbol]);

  return (
    <div className="glass-card rounded-2xl p-5">
      <h3 className="font-display text-lg font-semibold text-text-primary mb-4">
        Key Statistics
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="bg-surface rounded-xl p-4 border border-border animate-pulse"
              >
                <div className="h-3 w-16 bg-surface-elevated rounded mb-3" />
                <div className="h-5 w-20 bg-surface-elevated rounded" />
              </div>
            ))
          : stats.map((stat) => (
              <div
                key={stat.label}
                className={cn(
                  "group bg-surface rounded-xl p-4 border border-border",
                  "transition-all duration-200",
                  "hover:border-border hover:-translate-y-0.5 hover:bg-surface-elevated"
                )}
              >
                <p className="text-[11px] uppercase tracking-widest text-text-tertiary font-medium">
                  {stat.label}
                </p>
                <p className="text-lg font-mono font-semibold text-text-primary mt-1.5">
                  {stat.value}
                </p>
              </div>
            ))}
      </div>
    </div>
  );
}
