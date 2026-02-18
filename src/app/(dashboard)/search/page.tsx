"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  TrendingUp,
  Newspaper,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const mockStockResults = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    exchange: "NASDAQ",
    sector: "Technology",
    price: 224.87,
    change: 1.54,
  },
  {
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    exchange: "NASDAQ",
    sector: "Consumer Discretionary",
    price: 178.25,
    change: 2.31,
  },
  {
    symbol: "ABNB",
    name: "Airbnb Inc.",
    exchange: "NASDAQ",
    sector: "Consumer Discretionary",
    price: 156.42,
    change: -0.87,
  },
];

const mockNewsResults = [
  {
    id: 1,
    title: "Apple Reports Record Services Revenue in Q1 2026",
    source: "Bloomberg",
    time: "3h ago",
    sentiment: "bullish" as const,
  },
  {
    id: 2,
    title: "Amazon Expands Same-Day Delivery to 15 New Markets",
    source: "Reuters",
    time: "5h ago",
    sentiment: "bullish" as const,
  },
];

const mockOptionsResults = [
  {
    symbol: "AAPL",
    type: "call" as const,
    strike: 230,
    expiration: "Mar 21",
    volume: 12400,
    change: 15.3,
  },
];

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const hasResults = mockStockResults.length > 0 || mockNewsResults.length > 0;

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Title */}
      <div
        className="flex items-center gap-3 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out forwards" }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
          <Search className="h-5 w-5 text-accent-foreground" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Search Results</h1>
          {query && (
            <p className="text-sm text-text-secondary mt-0.5">
              Showing results for &quot;<span className="text-accent-foreground">{query}</span>&quot;
            </p>
          )}
        </div>
      </div>

      {hasResults ? (
        <div className="space-y-6">
          {/* Stocks Section */}
          {mockStockResults.length > 0 && (
            <div
              className="opacity-0"
              style={{ animation: "fadeSlideUp 0.5s ease-out 100ms forwards" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-accent-foreground" />
                <h2 className="font-display font-semibold text-sm text-text-secondary uppercase tracking-wider">Stocks</h2>
                <span className="text-xs text-text-tertiary font-mono">{mockStockResults.length}</span>
              </div>

              <div className="space-y-2">
                {mockStockResults.map((result, i) => {
                  const isPositive = result.change >= 0;
                  return (
                    <Link key={result.symbol} href={`/stocks/${result.symbol}`}>
                      <div
                        className="glass-card rounded-2xl p-4 hover:border-primary/20 hover:shadow-[0_0_20px_rgba(108,92,231,0.06)] transition-all duration-300 cursor-pointer opacity-0"
                        style={{ animation: `fadeSlideUp 0.5s ease-out ${150 + i * 80}ms forwards` }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                              <TrendingUp className="h-4 w-4 text-accent-foreground" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-semibold text-text-primary">{result.symbol}</span>
                                <span className="text-xs text-text-tertiary px-2 py-0.5 rounded-md bg-surface border border-border">
                                  {result.exchange}
                                </span>
                              </div>
                              <p className="text-sm text-text-secondary mt-0.5">{result.name}</p>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="font-mono font-semibold text-text-primary">${result.price.toFixed(2)}</p>
                            <div className={`flex items-center gap-1 justify-end mt-0.5 ${isPositive ? "text-gain" : "text-loss"}`}>
                              {isPositive ? (
                                <ArrowUpRight className="h-3 w-3" />
                              ) : (
                                <ArrowDownRight className="h-3 w-3" />
                              )}
                              <span className="text-sm font-mono">
                                {isPositive ? "+" : ""}{result.change.toFixed(2)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* News Section */}
          {mockNewsResults.length > 0 && (
            <div
              className="opacity-0"
              style={{ animation: "fadeSlideUp 0.5s ease-out 400ms forwards" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Newspaper className="h-4 w-4 text-accent-foreground" />
                <h2 className="font-display font-semibold text-sm text-text-secondary uppercase tracking-wider">News</h2>
                <span className="text-xs text-text-tertiary font-mono">{mockNewsResults.length}</span>
              </div>

              <div className="space-y-2">
                {mockNewsResults.map((article, i) => (
                  <div
                    key={article.id}
                    className="glass-card rounded-2xl p-4 hover:border-border transition-all duration-300 cursor-pointer opacity-0"
                    style={{ animation: `fadeSlideUp 0.5s ease-out ${450 + i * 80}ms forwards` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-border">
                          <Newspaper className="h-4 w-4 text-text-secondary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-text-primary text-sm">{article.title}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-accent-foreground">{article.source}</span>
                            <span className="text-text-tertiary">|</span>
                            <span className="text-xs text-text-tertiary">{article.time}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                        article.sentiment === "bullish"
                          ? "bg-gain/10 text-gain border border-gain/20"
                          : "bg-loss/10 text-loss border border-loss/20"
                      }`}>
                        {article.sentiment}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Options Section */}
          {mockOptionsResults.length > 0 && (
            <div
              className="opacity-0"
              style={{ animation: "fadeSlideUp 0.5s ease-out 600ms forwards" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="h-4 w-4 text-accent-foreground" />
                <h2 className="font-display font-semibold text-sm text-text-secondary uppercase tracking-wider">Options</h2>
                <span className="text-xs text-text-tertiary font-mono">{mockOptionsResults.length}</span>
              </div>

              <div className="space-y-2">
                {mockOptionsResults.map((option, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-2xl p-4 hover:border-border transition-all duration-300 cursor-pointer opacity-0"
                    style={{ animation: `fadeSlideUp 0.5s ease-out ${650 + i * 80}ms forwards` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          option.type === "call"
                            ? "bg-gain/10 border border-gain/20"
                            : "bg-loss/10 border border-loss/20"
                        }`}>
                          <BarChart3 className={`h-4 w-4 ${option.type === "call" ? "text-gain" : "text-loss"}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-semibold text-text-primary">{option.symbol}</span>
                            <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded-md ${
                              option.type === "call" ? "bg-gain/10 text-gain" : "bg-loss/10 text-loss"
                            }`}>
                              {option.type}
                            </span>
                            <span className="font-mono text-sm text-text-secondary">${option.strike}</span>
                          </div>
                          <p className="text-xs text-text-tertiary mt-0.5">exp {option.expiration}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-sm text-text-secondary">{option.volume.toLocaleString()} vol</p>
                        <p className="font-mono text-xs text-gain mt-0.5">+{option.change}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Empty State */
        <div
          className="glass-card rounded-2xl p-16 text-center opacity-0"
          style={{ animation: "fadeSlideUp 0.5s ease-out 100ms forwards" }}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface border border-border mx-auto mb-5">
            <Search className="h-8 w-8 text-text-secondary" />
          </div>
          <h3 className="font-display font-semibold text-text-primary text-lg">No results found</h3>
          <p className="text-sm text-text-secondary mt-2 max-w-sm mx-auto">
            Try searching for a stock symbol, company name, or keyword.
          </p>
        </div>
      )}
    </div>
  );
}
