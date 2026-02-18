"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

const gainers = [
  { symbol: "SMCI", name: "Super Micro Computer", price: 892.45, change: 12.34 },
  { symbol: "PLTR", name: "Palantir Technologies", price: 24.56, change: 8.92 },
  { symbol: "RIVN", name: "Rivian Automotive", price: 18.23, change: 7.45 },
  { symbol: "SOFI", name: "SoFi Technologies", price: 9.87, change: 6.78 },
  { symbol: "MARA", name: "Marathon Digital", price: 22.41, change: 5.34 },
];

const losers = [
  { symbol: "MRNA", name: "Moderna Inc.", price: 89.34, change: -8.12 },
  { symbol: "SNAP", name: "Snap Inc.", price: 12.45, change: -6.34 },
  { symbol: "LCID", name: "Lucid Group", price: 3.78, change: -5.21 },
  { symbol: "BYND", name: "Beyond Meat", price: 7.12, change: -4.56 },
  { symbol: "NKLA", name: "Nikola Corp.", price: 1.23, change: -3.89 },
];

function MoverRow({
  symbol,
  name,
  price,
  change,
  isGainer,
}: {
  symbol: string;
  name: string;
  price: number;
  change: number;
  isGainer: boolean;
}) {
  return (
    <Link
      href={`/stocks/${symbol}`}
      className={cn(
        "flex items-center justify-between rounded-lg px-3 py-2.5",
        "transition-all duration-200",
        "hover:bg-surface"
      )}
    >
      <div className="min-w-0">
        <p className="font-mono font-bold text-text-primary text-sm">{symbol}</p>
        <p className="text-[11px] text-text-tertiary truncate">{name}</p>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <span className="font-mono text-sm text-text-primary">
          ${price.toFixed(2)}
        </span>
        <span
          className={cn(
            "font-mono text-xs font-semibold",
            isGainer ? "text-gain" : "text-loss"
          )}
        >
          {change >= 0 ? "+" : ""}
          {change.toFixed(2)}%
        </span>
      </div>
    </Link>
  );
}

export function TopMovers() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Gainers Card */}
      <div
        className={cn(
          "glass-card rounded-2xl",
          "border-l-2 border-l-gain",
          "shadow-[0_0_20px_rgba(0,240,255,0.08)]"
        )}
      >
        <div className="flex items-center gap-2 px-5 pt-5 pb-3">
          <TrendingUp className="h-4 w-4 text-gain" />
          <h3 className="font-display font-semibold text-text-primary text-sm">
            Top Gainers
          </h3>
        </div>
        <div className="px-2 pb-3 space-y-0.5">
          {gainers.map((stock) => (
            <MoverRow key={stock.symbol} {...stock} isGainer={true} />
          ))}
        </div>
      </div>

      {/* Losers Card */}
      <div
        className={cn(
          "glass-card rounded-2xl",
          "border-l-2 border-l-loss",
          "shadow-[0_0_20px_rgba(255,59,122,0.08)]"
        )}
      >
        <div className="flex items-center gap-2 px-5 pt-5 pb-3">
          <TrendingDown className="h-4 w-4 text-loss" />
          <h3 className="font-display font-semibold text-text-primary text-sm">
            Top Losers
          </h3>
        </div>
        <div className="px-2 pb-3 space-y-0.5">
          {losers.map((stock) => (
            <MoverRow key={stock.symbol} {...stock} isGainer={false} />
          ))}
        </div>
      </div>
    </div>
  );
}
