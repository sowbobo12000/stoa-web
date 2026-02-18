"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWatchlistStore } from "@/stores/watchlist-store";
import { getQuote, getStock } from "@/lib/api/stocks";

interface PriceHeaderProps {
  symbol: string;
}

export function PriceHeader({ symbol }: PriceHeaderProps) {
  const { symbols, addSymbol, removeSymbol } = useWatchlistStore();
  const isInWatchlist = symbols.includes(symbol);

  const [displayName, setDisplayName] = useState(symbol);
  const [displayPrice, setDisplayPrice] = useState(0);
  const [displayChange, setDisplayChange] = useState(0);
  const [displayChangePercent, setDisplayChangePercent] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [quote, stock] = await Promise.allSettled([
          getQuote(symbol),
          getStock(symbol),
        ]);

        if (quote.status === "fulfilled" && quote.value) {
          const q = quote.value;
          setDisplayPrice(q.price);
          setDisplayChange(q.change);
          setDisplayChangePercent(
            (q as any).change_percent ?? q.changePercent ?? 0
          );
        }

        if (stock.status === "fulfilled" && stock.value) {
          setDisplayName(stock.value.name);
        }
      } catch (e) {
        console.error("Failed to fetch price header data", e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [symbol]);

  const isPositive = displayChange >= 0;
  const gainColor = "#00F0FF";
  const lossColor = "#FF3B7A";
  const dirColor = isPositive ? gainColor : lossColor;

  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
      <div>
        {/* Symbol + Company Name */}
        <div className="flex items-baseline gap-3">
          <h1 className="font-display text-3xl font-extrabold text-text-primary tracking-tight">
            {symbol}
          </h1>
          <span className="text-sm text-text-secondary font-medium">{displayName}</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-4 mt-3">
          {loading ? (
            <div className="h-12 w-48 rounded-lg bg-surface-elevated animate-pulse" />
          ) : (
            <>
              <span
                className="text-5xl font-mono font-bold text-text-primary"
                style={{
                  textShadow: `0 0 40px ${dirColor}08`,
                }}
              >
                ${displayPrice.toFixed(2)}
              </span>

              {/* Change badge with pulse animation */}
              <div
                className={cn(
                  "relative flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-sm font-semibold transition-all",
                  isPositive
                    ? "bg-gain/10 text-gain border border-gain/20"
                    : "bg-loss/10 text-loss border border-loss/20"
                )}
              >
                {/* Animated pulse ring */}
                <span
                  className={cn(
                    "absolute inset-0 rounded-full animate-pulse opacity-30",
                    isPositive
                      ? "shadow-[0_0_20px_rgba(0,240,255,0.15)]"
                      : "shadow-[0_0_20px_rgba(255,59,122,0.15)]"
                  )}
                />

                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {isPositive ? (
                    <polyline points="7 17 12 12 17 17 12 7" />
                  ) : (
                    <polyline points="7 7 12 12 17 7 12 17" />
                  )}
                </svg>

                <span>
                  {isPositive ? "+" : ""}
                  {displayChange.toFixed(2)}
                </span>
                <span className="text-xs opacity-70">
                  ({isPositive ? "+" : ""}
                  {displayChangePercent.toFixed(2)}%)
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Watchlist star button */}
      <button
        onClick={() =>
          isInWatchlist ? removeSymbol(symbol) : addSymbol(symbol)
        }
        className={cn(
          "flex items-center justify-center h-11 w-11 rounded-full border transition-all duration-200",
          isInWatchlist
            ? "bg-primary/10 border-primary/30 shadow-[0_0_16px_rgba(108,92,231,0.15)]"
            : "bg-surface border-border hover:border-border hover:bg-surface-elevated"
        )}
        aria-label={isInWatchlist ? "Remove from watchlist" : "Add to watchlist"}
      >
        <Star
          className={cn(
            "h-5 w-5 transition-colors",
            isInWatchlist
              ? "fill-primary text-primary"
              : "text-text-tertiary"
          )}
        />
      </button>
    </div>
  );
}
