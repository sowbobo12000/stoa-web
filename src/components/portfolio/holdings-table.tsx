"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatCurrency, formatPercent } from "@/lib/utils";

const mockHoldings = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    shares: 50,
    costBasis: 175.5,
    currentPrice: 224.87,
    marketValue: 11243.5,
    gain: 2468.5,
    gainPercent: 28.13,
    dayChange: 1.54,
    weight: 12.84,
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corp.",
    shares: 30,
    costBasis: 320.0,
    currentPrice: 412.56,
    marketValue: 12376.8,
    gain: 2776.8,
    gainPercent: 28.92,
    dayChange: -0.3,
    weight: 14.14,
  },
  {
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    shares: 15,
    costBasis: 450.0,
    currentPrice: 742.15,
    marketValue: 11132.25,
    gain: 4382.25,
    gainPercent: 64.92,
    dayChange: 1.69,
    weight: 12.72,
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    shares: 40,
    costBasis: 130.0,
    currentPrice: 165.23,
    marketValue: 6609.2,
    gain: 1409.2,
    gainPercent: 27.1,
    dayChange: 1.32,
    weight: 7.55,
  },
  {
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    shares: 25,
    costBasis: 140.0,
    currentPrice: 178.25,
    marketValue: 4456.25,
    gain: 956.25,
    gainPercent: 27.32,
    dayChange: 2.31,
    weight: 5.09,
  },
];

export function HoldingsTable() {
  return (
    <div className="space-y-1">
      {/* Header row */}
      <div className="flex items-center gap-4 px-4 py-2">
        <div className="flex-1 min-w-0">
          <span className="text-[11px] uppercase tracking-widest text-text-tertiary font-medium">
            Symbol
          </span>
        </div>
        <div className="w-16 text-right hidden sm:block">
          <span className="text-[11px] uppercase tracking-widest text-text-tertiary font-medium">
            Shares
          </span>
        </div>
        <div className="w-20 text-right hidden sm:block">
          <span className="text-[11px] uppercase tracking-widest text-text-tertiary font-medium">
            Avg Cost
          </span>
        </div>
        <div className="w-24 text-right">
          <span className="text-[11px] uppercase tracking-widest text-text-tertiary font-medium">
            Mkt Value
          </span>
        </div>
        <div className="w-28 text-right hidden md:block">
          <span className="text-[11px] uppercase tracking-widest text-text-tertiary font-medium">
            P&L
          </span>
        </div>
        <div className="w-16 text-right hidden md:block">
          <span className="text-[11px] uppercase tracking-widest text-text-tertiary font-medium">
            Day
          </span>
        </div>
        <div className="w-24 text-right hidden lg:block">
          <span className="text-[11px] uppercase tracking-widest text-text-tertiary font-medium">
            Weight
          </span>
        </div>
      </div>

      {/* Rows */}
      {mockHoldings.map((holding) => {
        const isPositive = holding.gain >= 0;
        const isDayPositive = holding.dayChange >= 0;

        return (
          <Link
            key={holding.symbol}
            href={`/stocks/${holding.symbol}`}
            className={cn(
              "flex items-center gap-4 px-4 py-3 rounded-xl",
              "transition-all duration-200 border border-transparent",
              "hover:bg-surface hover:border-border"
            )}
          >
            {/* Symbol + Name */}
            <div className="flex-1 min-w-0">
              <span className="font-mono font-bold text-text-primary text-sm">
                {holding.symbol}
              </span>
              <p className="text-[11px] text-text-tertiary truncate">{holding.name}</p>
            </div>

            {/* Shares */}
            <div className="w-16 text-right hidden sm:block">
              <span className="font-mono text-sm text-text-secondary">
                {holding.shares}
              </span>
            </div>

            {/* Avg Cost */}
            <div className="w-20 text-right hidden sm:block">
              <span className="font-mono text-sm text-text-secondary">
                ${holding.costBasis.toFixed(2)}
              </span>
            </div>

            {/* Market Value */}
            <div className="w-24 text-right">
              <span className="font-mono text-sm font-semibold text-text-primary">
                {formatCurrency(holding.marketValue)}
              </span>
            </div>

            {/* P&L */}
            <div className="w-28 text-right hidden md:block">
              <span
                className={cn(
                  "font-mono text-sm font-semibold",
                  isPositive
                    ? "text-gain"
                    : "text-loss"
                )}
                style={{
                  textShadow: isPositive
                    ? "0 0 12px rgba(0,240,255,0.2)"
                    : "0 0 12px rgba(255,59,122,0.2)",
                }}
              >
                {isPositive ? "+" : ""}
                {formatCurrency(holding.gain)}
              </span>
              <p
                className={cn(
                  "text-[11px] font-mono",
                  isPositive ? "text-gain/60" : "text-loss/60"
                )}
              >
                {formatPercent(holding.gainPercent)}
              </p>
            </div>

            {/* Day Change badge */}
            <div className="w-16 text-right hidden md:block">
              <span
                className={cn(
                  "inline-flex items-center px-1.5 py-0.5 rounded-md text-[11px] font-mono font-medium",
                  isDayPositive
                    ? "bg-gain/10 text-gain"
                    : "bg-loss/10 text-loss"
                )}
              >
                {isDayPositive ? "+" : ""}
                {holding.dayChange.toFixed(2)}%
              </span>
            </div>

            {/* Weight - progress bar */}
            <div className="w-24 text-right hidden lg:block">
              <div className="flex items-center gap-2 justify-end">
                <div className="w-12 h-1.5 bg-surface-elevated rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE]"
                    style={{ width: `${Math.min(holding.weight * 3, 100)}%` }}
                  />
                </div>
                <span className="font-mono text-[11px] text-text-secondary w-10 text-right">
                  {holding.weight.toFixed(1)}%
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
