"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getQuote } from "@/lib/api/stocks";
import type { Quote } from "@/types/stock";
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Filter,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Stock metadata & symbols
// ---------------------------------------------------------------------------

const STOCK_SYMBOLS = ["AAPL", "MSFT", "GOOGL", "AMZN", "NVDA", "META", "TSLA", "NFLX", "AMD", "CRM", "PLTR", "COIN", "SOFI", "SPY", "QQQ"];

const STOCK_INFO: Record<string, { name: string; sector: string; marketCap: string }> = {
  AAPL: { name: "Apple Inc.", sector: "Technology", marketCap: "3.45T" },
  MSFT: { name: "Microsoft Corp.", sector: "Technology", marketCap: "3.07T" },
  GOOGL: { name: "Alphabet Inc.", sector: "Technology", marketCap: "2.04T" },
  AMZN: { name: "Amazon.com Inc.", sector: "Technology", marketCap: "1.85T" },
  NVDA: { name: "NVIDIA Corp.", sector: "Technology", marketCap: "1.83T" },
  META: { name: "Meta Platforms Inc.", sector: "Technology", marketCap: "1.31T" },
  TSLA: { name: "Tesla Inc.", sector: "Consumer", marketCap: "792B" },
  NFLX: { name: "Netflix Inc.", sector: "Technology", marketCap: "350B" },
  AMD: { name: "AMD Inc.", sector: "Technology", marketCap: "230B" },
  CRM: { name: "Salesforce Inc.", sector: "Technology", marketCap: "250B" },
  PLTR: { name: "Palantir Technologies", sector: "Technology", marketCap: "55B" },
  COIN: { name: "Coinbase Global", sector: "Finance", marketCap: "45B" },
  SOFI: { name: "SoFi Technologies", sector: "Finance", marketCap: "12B" },
  SPY: { name: "SPDR S&P 500 ETF", sector: "ETF", marketCap: "-" },
  QQQ: { name: "Invesco QQQ Trust", sector: "ETF", marketCap: "-" },
};

const sectors = ["All", "Technology", "Healthcare", "Finance", "Energy", "Consumer", "Industrial", "ETF"];

// Mini sparkline
function MiniSparkline({ positive, width = 56, height = 20 }: { positive: boolean; width?: number; height?: number }) {
  const pts = positive
    ? [10, 8, 12, 9, 14, 11, 16, 13, 18, 20]
    : [20, 18, 16, 17, 13, 15, 10, 12, 8, 6];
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

  const color = positive ? "var(--color-gain)" : "var(--color-loss)";

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StocksPage() {
  const [selectedSector, setSelectedSector] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [stockData, setStockData] = useState<
    { symbol: string; name: string; price: number; change: number; marketCap: string; volume: string; sector: string }[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStocks() {
      try {
        const results = await Promise.allSettled(
          STOCK_SYMBOLS.map((sym) => getQuote(sym))
        );
        const data = results.map((result, i) => {
          const sym = STOCK_SYMBOLS[i];
          const info = STOCK_INFO[sym] || { name: sym, sector: "Other", marketCap: "-" };
          if (result.status === "fulfilled" && result.value) {
            const q = result.value;
            return {
              symbol: sym,
              name: info.name,
              price: q.price,
              change: (q as any).change_percent ?? q.changePercent ?? 0,
              marketCap: info.marketCap,
              volume: q.volume ? `${(q.volume / 1000000).toFixed(1)}M` : "0",
              sector: info.sector,
            };
          }
          return { symbol: sym, name: info.name, price: 0, change: 0, marketCap: info.marketCap, volume: "0", sector: info.sector };
        });
        setStockData(data);
      } catch (e) {
        console.error("Failed to fetch stocks", e);
      } finally {
        setLoading(false);
      }
    }
    fetchStocks();
  }, []);

  const filtered = stockData.filter((s) => {
    const matchesSector = selectedSector === "All" || s.sector === selectedSector;
    const matchesSearch =
      searchQuery === "" ||
      s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSector && matchesSearch;
  });

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-text-primary">Stocks</h1>
          <p className="text-sm text-text-secondary mt-1">Browse and track market movers</p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search stocks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary/30 focus:shadow-[0_0_20px_rgba(108,92,231,0.08)] transition-all"
          />
        </div>
      </div>

      {/* Sector filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="h-4 w-4 text-text-secondary shrink-0" />
        {sectors.map((sector) => (
          <button
            key={sector}
            onClick={() => setSelectedSector(sector)}
            className={`
              px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap
              ${
                selectedSector === sector
                  ? "bg-primary/20 text-accent-foreground border border-primary/30 shadow-[0_0_12px_rgba(108,92,231,0.15)]"
                  : "bg-surface text-text-secondary border border-border hover:text-text-secondary hover:bg-surface-elevated"
              }
            `}
          >
            {sector}
          </button>
        ))}
      </div>

      {/* Stocks table */}
      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        {/* Header row */}
        <div className="grid grid-cols-[1fr_100px_80px_80px_60px_80px] gap-4 px-5 py-3 border-b border-border text-[10px] uppercase tracking-wider text-text-tertiary font-medium">
          <span>Stock</span>
          <span className="text-right">Price</span>
          <span className="text-right">Change</span>
          <span className="text-right hidden sm:block">Market Cap</span>
          <span className="text-center hidden md:block">Chart</span>
          <span className="text-right hidden sm:block">Volume</span>
        </div>

        {/* Loading skeleton */}
        {loading && Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="grid grid-cols-[1fr_100px_80px_80px_60px_80px] gap-4 items-center px-5 py-3.5 border-b border-border last:border-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface-elevated animate-pulse" />
              <div className="space-y-1.5">
                <div className="w-12 h-3 rounded bg-surface-elevated animate-pulse" />
                <div className="w-24 h-2 rounded bg-surface-elevated animate-pulse" />
              </div>
            </div>
            <div className="h-3 w-16 rounded bg-surface-elevated animate-pulse ml-auto" />
            <div className="h-5 w-14 rounded-full bg-surface-elevated animate-pulse ml-auto" />
            <div className="h-3 w-10 rounded bg-surface-elevated animate-pulse ml-auto hidden sm:block" />
            <div className="hidden md:block" />
            <div className="h-3 w-10 rounded bg-surface-elevated animate-pulse ml-auto hidden sm:block" />
          </div>
        ))}

        {/* Rows */}
        {!loading && filtered.map((stock, i) => {
          const pos = stock.change >= 0;
          return (
            <Link
              key={stock.symbol}
              href={`/stocks/${stock.symbol}`}
              className="grid grid-cols-[1fr_100px_80px_80px_60px_80px] gap-4 items-center px-5 py-3.5 border-b border-border last:border-0 hover:bg-surface transition-all duration-200 animate-fade-in"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {/* Stock info */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-surface-elevated border border-border shrink-0">
                  <span className="text-xs font-mono font-bold text-text-primary">
                    {stock.symbol.slice(0, 2)}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-sm font-bold text-text-primary">{stock.symbol}</p>
                  <p className="text-[11px] text-text-primary/25 truncate">{stock.name}</p>
                </div>
              </div>

              {/* Price */}
              <span className="font-mono text-sm font-semibold text-text-primary text-right">
                ${stock.price.toFixed(2)}
              </span>

              {/* Change */}
              <div className="text-right">
                <span
                  className={`
                    inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-mono font-semibold
                    ${
                      pos
                        ? "bg-gain/10 text-gain"
                        : "bg-loss/10 text-loss"
                    }
                  `}
                >
                  {pos ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {pos ? "+" : ""}{stock.change.toFixed(2)}%
                </span>
              </div>

              {/* Market Cap */}
              <span className="font-mono text-xs text-text-secondary text-right hidden sm:block">
                ${stock.marketCap}
              </span>

              {/* Mini chart */}
              <div className="hidden md:flex justify-center">
                <MiniSparkline positive={pos} />
              </div>

              {/* Volume */}
              <span className="font-mono text-xs text-text-tertiary text-right hidden sm:block">
                {stock.volume}
              </span>
            </Link>
          );
        })}

        {!loading && filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-text-tertiary">
            No stocks match your search.
          </div>
        )}
      </div>
    </div>
  );
}
