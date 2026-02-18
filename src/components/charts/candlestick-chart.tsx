"use client";

import { useState, useEffect } from "react";
import { CHART_TIMEFRAMES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { getChart } from "@/lib/api/stocks";

interface CandlestickChartProps {
  symbol: string;
}

interface Bar {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

const TIMEFRAME_MAP: Record<string, { interval: string; range: string }> = {
  "1D": { interval: "5min", range: "1d" },
  "1W": { interval: "1h", range: "1w" },
  "1M": { interval: "1d", range: "1mo" },
  "3M": { interval: "1d", range: "3mo" },
  "1Y": { interval: "1d", range: "1y" },
  "5Y": { interval: "1wk", range: "5y" },
};

export function CandlestickChart({ symbol }: CandlestickChartProps) {
  const [activeTimeframe, setActiveTimeframe] = useState("1M");
  const [bars, setBars] = useState<Bar[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchChart() {
      setLoading(true);
      try {
        const params = TIMEFRAME_MAP[activeTimeframe] || TIMEFRAME_MAP["1M"];
        const data = await getChart(symbol, {
          interval: params.interval,
          range: params.range,
        });
        if (data?.bars) {
          setBars(data.bars);
        }
      } catch (e) {
        console.error("Failed to fetch chart", e);
      } finally {
        setLoading(false);
      }
    }
    fetchChart();
  }, [symbol, activeTimeframe]);

  // Compute min/max for scaling
  const prices = bars.length > 0 ? bars.map((b) => [b.low, b.high]).flat() : [0, 100];
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice || 1;

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      {/* Timeframe selector row */}
      <div className="flex items-center justify-end gap-1.5 px-4 pt-4 pb-2">
        {CHART_TIMEFRAMES.map((tf) => {
          const isActive = activeTimeframe === tf.label;
          return (
            <button
              key={tf.label}
              className={cn(
                "h-7 px-3 rounded-full text-xs font-medium transition-all duration-200",
                isActive
                  ? "bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white shadow-[0_0_16px_rgba(108,92,231,0.3)]"
                  : "bg-surface text-text-secondary border border-border hover:text-text-primary hover:border-border"
              )}
              onClick={() => setActiveTimeframe(tf.label)}
            >
              {tf.label}
            </button>
          );
        })}
      </div>

      {/* Chart area */}
      <div className="relative h-[400px] w-full bg-gradient-to-b from-[#0A0A12] to-[#08080F]">
        {/* Subtle grid lines */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          {[0.2, 0.4, 0.6, 0.8].map((y) => (
            <line
              key={`h-${y}`}
              x1="0"
              y1={`${y * 100}%`}
              x2="100%"
              y2={`${y * 100}%`}
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
          ))}
          {[0.2, 0.4, 0.6, 0.8].map((x) => (
            <line
              key={`v-${x}`}
              x1={`${x * 100}%`}
              y1="0"
              x2={`${x * 100}%`}
              y2="100%"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* Price labels on right */}
        {bars.length > 0 && (
          <div className="absolute right-3 inset-y-0 flex flex-col justify-between py-8 text-[10px] font-mono text-text-tertiary">
            {[0.0, 0.25, 0.5, 0.75, 1.0].map((pct) => (
              <span key={pct}>${(maxPrice - pct * priceRange).toFixed(2)}</span>
            ))}
          </div>
        )}

        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-8 w-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        ) : bars.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
                <svg
                  className="h-7 w-7 text-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <p className="text-sm text-text-tertiary font-medium">
                No chart data available
              </p>
            </div>
          </div>
        ) : (
          /* Real candlestick bars */
          <div className="absolute bottom-6 left-6 right-16 flex items-end gap-[1px] h-[340px]">
            {bars.map((bar, i) => {
              const isUp = bar.close >= bar.open;
              const bodyTop = Math.max(bar.open, bar.close);
              const bodyBottom = Math.min(bar.open, bar.close);
              const bodyHeight = ((bodyTop - bodyBottom) / priceRange) * 100;
              const bodyOffset = ((maxPrice - bodyTop) / priceRange) * 100;
              const wickTop = ((maxPrice - bar.high) / priceRange) * 100;
              const wickBottom = ((maxPrice - bar.low) / priceRange) * 100;
              const wickHeight = wickBottom - wickTop;

              return (
                <div
                  key={i}
                  className="flex-1 relative min-w-[1px]"
                  style={{ height: "100%" }}
                >
                  {/* Wick */}
                  <div
                    className={cn(
                      "absolute left-1/2 -translate-x-1/2 w-[1px]",
                      isUp ? "bg-gain/50" : "bg-loss/50"
                    )}
                    style={{
                      top: `${wickTop}%`,
                      height: `${Math.max(wickHeight, 0.5)}%`,
                    }}
                  />
                  {/* Body */}
                  <div
                    className={cn(
                      "absolute left-0 right-0 rounded-[1px] min-h-[1px]",
                      isUp ? "bg-gain" : "bg-loss"
                    )}
                    style={{
                      top: `${bodyOffset}%`,
                      height: `${Math.max(bodyHeight, 0.3)}%`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-border flex items-center justify-between">
        <span className="text-[10px] text-text-tertiary">
          {bars.length > 0 ? `${bars.length} bars` : ""}
        </span>
        <span className="text-[10px] text-text-tertiary">
          {symbol} · {activeTimeframe}
        </span>
      </div>
    </div>
  );
}
