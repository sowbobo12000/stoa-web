"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useWatchlistStore } from "@/stores/watchlist-store";
import { getQuote } from "@/lib/api/stocks";
import type { Quote } from "@/types/stock";
import {
  Activity,
  Brain,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Bell,
  Zap,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const marketIndices = [
  { name: "S&P 500", value: 5892.34, change: 1.21 },
  { name: "NASDAQ", value: 18945.67, change: 1.54 },
  { name: "DOW", value: 42567.89, change: 0.87 },
  { name: "VIX", value: 15.23, change: -8.45 },
];

const STOCK_NAMES: Record<string, string> = {
  AAPL: "Apple Inc.",
  GOOGL: "Alphabet Inc.",
  MSFT: "Microsoft Corp.",
  AMZN: "Amazon.com Inc.",
  TSLA: "Tesla Inc.",
  NVDA: "NVIDIA Corp.",
  META: "Meta Platforms Inc.",
};

const gainers = [
  { symbol: "SMCI", name: "Super Micro Computer", price: 892.45, change: 12.34 },
  { symbol: "PLTR", name: "Palantir Technologies", price: 24.56, change: 8.92 },
  { symbol: "RIVN", name: "Rivian Automotive", price: 18.23, change: 7.45 },
  { symbol: "SOFI", name: "SoFi Technologies", price: 9.87, change: 6.78 },
  { symbol: "COIN", name: "Coinbase Global", price: 267.34, change: 5.23 },
];

const losers = [
  { symbol: "MRNA", name: "Moderna Inc.", price: 89.34, change: -8.12 },
  { symbol: "SNAP", name: "Snap Inc.", price: 12.45, change: -6.34 },
  { symbol: "LCID", name: "Lucid Group", price: 3.78, change: -5.21 },
  { symbol: "BYND", name: "Beyond Meat", price: 7.12, change: -4.56 },
  { symbol: "NKLA", name: "Nikola Corp.", price: 1.02, change: -3.87 },
];

// ---------------------------------------------------------------------------
// Inline mini sparkline for market index cards (deterministic per-name seed)
// ---------------------------------------------------------------------------

function MiniSparkline({
  positive,
  width = 64,
  height = 24,
}: {
  positive: boolean;
  width?: number;
  height?: number;
}) {
  // Deterministic-ish sparkline points
  const pts = positive
    ? [12, 10, 14, 11, 16, 13, 18, 15, 20, 22]
    : [22, 20, 18, 19, 15, 17, 12, 14, 10, 8];
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const range = max - min || 1;

  const d = pts
    .map((v, i) => {
      const x = (i / (pts.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 4) - 2;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const color = positive ? "#00F0FF" : "#FF3B7A";
  const gradId = positive ? "sparkGrad_pos" : "sparkGrad_neg";

  // area fill path
  const areaD = `${d} L${width},${height} L0,${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${gradId})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Reusable glass card wrapper
// ---------------------------------------------------------------------------

function GlassCard({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`
        glass-card
        rounded-2xl
        transition-all duration-300 ease-out
        hover:translate-y-[-1px]
        ${className}
      `}
      style={style}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dashboard page
// ---------------------------------------------------------------------------

export default function DashboardPage() {
  const { symbols } = useWatchlistStore();
  const [quotes, setQuotes] = useState<Record<string, Quote>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchQuotes() {
      try {
        const results = await Promise.allSettled(
          symbols.map((sym) => getQuote(sym))
        );
        const quoteMap: Record<string, Quote> = {};
        results.forEach((result, i) => {
          if (result.status === "fulfilled" && result.value) {
            quoteMap[symbols[i]] = result.value;
          }
        });
        setQuotes(quoteMap);
      } catch (e) {
        console.error("Failed to fetch quotes", e);
      } finally {
        setLoading(false);
      }
    }
    if (symbols.length > 0) fetchQuotes();
    else setLoading(false);
  }, [symbols]);

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* ----------------------------------------------------------------- */}
      {/* Market Indices - 4 cards in a row                                  */}
      {/* ----------------------------------------------------------------- */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {marketIndices.map((idx, i) => {
          const positive = idx.change >= 0;
          return (
            <GlassCard
              key={idx.name}
              className="relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Subtle gradient accent in the corner */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{
                  background: positive
                    ? "radial-gradient(circle, #00F0FF 0%, transparent 70%)"
                    : "radial-gradient(circle, #FF3B7A 0%, transparent 70%)",
                }}
              />

              <div className="p-4 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                    {idx.name}
                  </span>
                  <MiniSparkline positive={positive} />
                </div>

                <p className="text-2xl font-mono font-bold text-text-primary">
                  {idx.value.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>

                {/* Glowing pill badge */}
                <div className="mt-2">
                  <span
                    className={`
                      inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono font-semibold
                      ${
                        positive
                          ? "bg-gain/10 text-gain shadow-[0_0_12px_rgba(0,240,255,0.15)]"
                          : "bg-loss/10 text-loss shadow-[0_0_12px_rgba(255,59,122,0.15)]"
                      }
                    `}
                  >
                    {positive ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {positive ? "+" : ""}
                    {idx.change.toFixed(2)}%
                  </span>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Bento Grid                                                         */}
      {/* ----------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 auto-rows-auto">
        {/* ---- Watchlist (spans 2 cols, 2 rows on xl) ---- */}
        <GlassCard
          className="md:col-span-2 xl:row-span-2 animate-slide-up"
          style={{ animationDelay: "400ms" }}
        >
          <div className="p-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/15">
                  <Activity className="h-4 w-4 text-accent-foreground" />
                </div>
                <h2 className="font-display text-lg font-semibold text-text-primary">
                  Watchlist
                </h2>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-surface-elevated border border-border text-text-secondary">
                {symbols.length} stocks
              </span>
            </div>

            {/* Stock rows */}
            <div className="space-y-1">
              {symbols.map((sym, i) => {
                const quote = quotes[sym];
                const d = {
                  name: STOCK_NAMES[sym] || sym,
                  price: quote?.price ?? 0,
                  change: quote?.change ?? 0,
                  changePercent: (quote as any)?.change_percent ?? quote?.changePercent ?? 0,
                };
                const pos = d.change >= 0;
                return (
                  <Link
                    key={sym}
                    href={`/stocks/${sym}`}
                    className={`
                      flex items-center justify-between px-3 py-2.5 -mx-1 rounded-xl
                      transition-all duration-200
                      hover:bg-surface-elevated
                      group
                      animate-fade-in
                    `}
                    style={{ animationDelay: `${500 + i * 60}ms` }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono font-bold text-sm text-text-primary w-14 shrink-0">
                        {sym}
                      </span>
                      <span className="text-xs text-text-tertiary truncate hidden sm:block">
                        {d.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="hidden md:block">
                        <MiniSparkline positive={pos} width={48} height={18} />
                      </div>
                      <span className="font-mono text-sm font-semibold text-text-primary w-20 text-right">
                        ${d.price.toFixed(2)}
                      </span>
                      <span
                        className={`
                          font-mono text-xs font-semibold w-16 text-right
                          ${pos ? "text-gain" : "text-loss"}
                        `}
                      >
                        {pos ? "+" : ""}
                        {d.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </GlassCard>

        {/* ---- AI Digest (spans 2 cols on xl) ---- */}
        <GlassCard
          className="md:col-span-2 relative overflow-hidden animate-slide-up"
          style={{ animationDelay: "500ms" }}
        >
          {/* Gradient accent left border */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#6C5CE7] to-[#A29BFE]" />

          {/* Animated shimmer edge */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] overflow-hidden">
            <div
              className="w-full h-16 bg-gradient-to-b from-transparent via-white/40 to-transparent animate-shimmer"
              style={{ animationDuration: "3s" }}
            />
          </div>

          <div className="p-5 pl-6">
            {/* Header */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/15">
                <Brain className="h-4 w-4 text-accent-foreground" />
              </div>
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Stoa AI
              </h2>
              <span className="text-[10px] uppercase tracking-widest text-accent-foreground font-semibold bg-primary/10 px-2 py-0.5 rounded-full">
                Digest
              </span>
            </div>

            {/* Market Summary */}
            <div className="mb-4">
              <h4 className="text-xs uppercase tracking-wider text-text-secondary mb-1.5">
                Market Summary
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                Markets rallied on strong retail sales data. Tech led gains with NASDAQ up{" "}
                <span className="text-gain font-mono font-semibold">+1.54%</span>. Bond
                yields rose modestly as investors digest consumer resilience signals.
              </p>
            </div>

            {/* Portfolio Impact */}
            <div className="mb-4">
              <h4 className="text-xs uppercase tracking-wider text-text-secondary mb-2">
                Portfolio Impact
              </h4>
              <div className="space-y-2">
                {[
                  {
                    ticker: "AAPL",
                    sentiment: "positive" as const,
                    text: "TSMC reported record January revenue, positive for iPhone demand outlook",
                  },
                  {
                    ticker: "MSFT",
                    sentiment: "positive" as const,
                    text: "Azure AI revenue growth accelerated per channel partner checks",
                  },
                  {
                    ticker: "TSLA",
                    sentiment: "negative" as const,
                    text: "European market share fell to 14% amid domestic EV competition",
                  },
                ].map((item) => (
                  <div
                    key={item.ticker}
                    className="flex items-start gap-3 p-2.5 rounded-xl bg-surface border border-border"
                  >
                    <span
                      className={`
                        shrink-0 mt-0.5 inline-flex items-center px-2 py-0.5 rounded-md text-xs font-mono font-bold
                        ${
                          item.sentiment === "positive"
                            ? "bg-gain/10 text-gain border border-gain/20"
                            : "bg-loss/10 text-loss border border-loss/20"
                        }
                      `}
                    >
                      {item.ticker}
                    </span>
                    <p className="text-xs text-text-secondary leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Focus */}
            <div>
              <h4 className="text-xs uppercase tracking-wider text-text-secondary mb-1.5">
                Today&apos;s Focus
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                Retail sales beat supports{" "}
                <span className="text-text-primary font-medium">soft-landing narrative</span>. Watch
                for{" "}
                <span className="text-warning font-medium">Fed speakers this week</span> for
                rate cut expectation signals.
              </p>
            </div>
          </div>
        </GlassCard>

        {/* ---- Top Movers: Gainers (1 col) ---- */}
        <GlassCard
          className="relative overflow-hidden animate-slide-up"
          style={{ animationDelay: "600ms" }}
        >
          {/* Cyan top accent */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/50 to-transparent" />

          <div className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-4 w-4 text-gain" />
              <h3 className="font-display text-sm font-semibold text-text-primary">
                Gainers
              </h3>
            </div>

            <div className="space-y-2">
              {gainers.map((stock) => (
                <Link
                  key={stock.symbol}
                  href={`/stocks/${stock.symbol}`}
                  className="flex items-center justify-between py-1.5 group transition-colors hover:bg-surface rounded-lg px-2 -mx-2"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-text-primary">
                      {stock.symbol}
                    </span>
                    <p className="text-[10px] text-text-tertiary mt-0.5 hidden md:block">
                      {stock.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-text-secondary">
                      ${stock.price.toFixed(2)}
                    </span>
                    <p className="text-[11px] font-mono font-semibold text-gain">
                      +{stock.change.toFixed(2)}%
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* ---- Top Movers: Losers (1 col) ---- */}
        <GlassCard
          className="relative overflow-hidden animate-slide-up"
          style={{ animationDelay: "700ms" }}
        >
          {/* Rose top accent */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF3B7A]/50 to-transparent" />

          <div className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown className="h-4 w-4 text-loss" />
              <h3 className="font-display text-sm font-semibold text-text-primary">
                Losers
              </h3>
            </div>

            <div className="space-y-2">
              {losers.map((stock) => (
                <Link
                  key={stock.symbol}
                  href={`/stocks/${stock.symbol}`}
                  className="flex items-center justify-between py-1.5 group transition-colors hover:bg-surface rounded-lg px-2 -mx-2"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-text-primary">
                      {stock.symbol}
                    </span>
                    <p className="text-[10px] text-text-tertiary mt-0.5 hidden md:block">
                      {stock.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-text-secondary">
                      ${stock.price.toFixed(2)}
                    </span>
                    <p className="text-[11px] font-mono font-semibold text-loss">
                      {stock.change.toFixed(2)}%
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* ---- Quick Stats (spans 2 cols) ---- */}
        <GlassCard
          className="md:col-span-2 animate-slide-up"
          style={{ animationDelay: "800ms" }}
        >
          <div className="p-5">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/15">
                <Zap className="h-4 w-4 text-accent-foreground" />
              </div>
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Quick Stats
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {/* Portfolio Value */}
              <div className="relative overflow-hidden rounded-xl bg-surface border border-border p-4">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-primary/50 to-transparent" />
                <Wallet className="h-4 w-4 text-text-secondary mb-2" />
                <p className="text-xs uppercase tracking-wider text-text-secondary mb-1">
                  Portfolio Value
                </p>
                <p className="text-xl font-mono font-bold text-text-primary">
                  $142,847
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className="h-3 w-3 text-gain" />
                  <span className="text-xs font-mono text-gain">+2.34%</span>
                </div>
              </div>

              {/* Daily P&L */}
              <div className="relative overflow-hidden rounded-xl bg-surface border border-border p-4">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-gain/50 to-transparent" />
                <TrendingUp className="h-4 w-4 text-text-secondary mb-2" />
                <p className="text-xs uppercase tracking-wider text-text-secondary mb-1">
                  Daily P&amp;L
                </p>
                <p className="text-xl font-mono font-bold text-gain">
                  +$3,284
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className="h-3 w-3 text-gain" />
                  <span className="text-xs font-mono text-gain">+2.35%</span>
                </div>
              </div>

              {/* Active Alerts */}
              <div className="relative overflow-hidden rounded-xl bg-surface border border-border p-4">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-warning/50 to-transparent" />
                <Bell className="h-4 w-4 text-text-secondary mb-2" />
                <p className="text-xs uppercase tracking-wider text-text-secondary mb-1">
                  Active Alerts
                </p>
                <p className="text-xl font-mono font-bold text-text-primary">
                  12
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-warning animate-pulse-dot" />
                  <span className="text-xs text-warning">3 triggered</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
