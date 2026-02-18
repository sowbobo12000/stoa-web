"use client";

import Link from "next/link";
import { Sparkline } from "@/components/charts/sparkline";
import { useWatchlistStore } from "@/stores/watchlist-store";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const mockPrices: Record<
  string,
  { name: string; price: number; change: number; changePercent: number }
> = {
  AAPL: { name: "Apple Inc.", price: 224.87, change: 3.42, changePercent: 1.54 },
  GOOGL: { name: "Alphabet Inc.", price: 165.23, change: 2.15, changePercent: 1.32 },
  MSFT: { name: "Microsoft Corp.", price: 412.56, change: -1.23, changePercent: -0.3 },
  AMZN: { name: "Amazon.com Inc.", price: 178.25, change: 4.02, changePercent: 2.31 },
  TSLA: { name: "Tesla Inc.", price: 248.92, change: -5.67, changePercent: -2.23 },
  NVDA: { name: "NVIDIA Corp.", price: 742.15, change: 12.34, changePercent: 1.69 },
  META: { name: "Meta Platforms Inc.", price: 512.78, change: 8.9, changePercent: 1.77 },
};

export function WatchlistTable() {
  const { symbols, removeSymbol } = useWatchlistStore();

  return (
    <div className="space-y-1.5">
      {symbols.map((symbol, index) => {
        const data = mockPrices[symbol] || {
          name: symbol,
          price: 0,
          change: 0,
          changePercent: 0,
        };
        const isPositive = data.change >= 0;

        return (
          <Link
            key={symbol}
            href={`/stocks/${symbol}`}
            className={cn(
              "group flex items-center gap-4 rounded-xl py-3 px-4",
              "transition-all duration-300 border border-transparent",
              "hover:bg-surface hover:border-border"
            )}
            style={{
              animationDelay: `${index * 50}ms`,
              animation: "fadeSlideIn 0.4s ease-out both",
            }}
          >
            {/* Left: Symbol + Company */}
            <div className="flex-1 min-w-0">
              <span className="font-mono font-bold text-text-primary text-sm">
                {symbol}
              </span>
              <p className="text-xs text-text-secondary truncate">{data.name}</p>
            </div>

            {/* Center: Sparkline */}
            <div className="hidden sm:block flex-shrink-0">
              <Sparkline positive={isPositive} width={72} height={24} />
            </div>

            {/* Right: Price + Change */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="font-mono font-semibold text-text-primary text-sm">
                ${data.price.toFixed(2)}
              </span>

              <div
                className={cn(
                  "flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono font-medium",
                  isPositive
                    ? "bg-gain/10 text-gain"
                    : "bg-loss/10 text-loss"
                )}
              >
                {isPositive ? "+" : ""}
                {data.changePercent.toFixed(2)}%
              </div>

              {/* Remove button */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  removeSymbol(symbol);
                }}
                className="h-7 w-7 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-elevated"
              >
                <X className="h-3 w-3 text-text-tertiary" />
              </button>
            </div>
          </Link>
        );
      })}

      {symbols.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-sm text-text-tertiary">
            No stocks in your watchlist yet.
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
