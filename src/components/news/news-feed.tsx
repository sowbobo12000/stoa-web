"use client";

import { useState } from "react";
import { NewsCard } from "./news-card";
import { cn } from "@/lib/utils";

interface NewsFeedProps {
  symbol?: string;
}

const categories = ["All", "Earnings", "Macro", "M&A", "Crypto", "Tech"];

const mockNews = [
  {
    title: "Apple's AI Push Could Drive Services Revenue to $100B by 2027",
    source: "Bloomberg",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    symbols: ["AAPL"],
    sentiment: "positive" as const,
    sentimentScore: 0.72,
    summary:
      "Bloomberg analysis projects Apple Intelligence features will drive App Store and iCloud subscription growth, potentially pushing services segment to $100B annual revenue by fiscal 2027.",
  },
  {
    title: "Fed Minutes Show Officials Cautious on Rate Cuts Amid Sticky Inflation",
    source: "Reuters",
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    symbols: ["SPY", "TLT"],
    sentiment: "negative" as const,
    sentimentScore: 0.65,
    summary:
      "Federal Reserve minutes revealed policymakers remain cautious about cutting rates too quickly, citing persistent inflation in services and housing sectors.",
  },
  {
    title: "NVIDIA's Data Center Revenue Beats Expectations as AI Demand Surges",
    source: "CNBC",
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    symbols: ["NVDA"],
    sentiment: "positive" as const,
    sentimentScore: 0.85,
    summary:
      "NVIDIA reported data center revenue of $22.6B, beating estimates by 8%, driven by continued demand for H100 and new Blackwell GPUs from hyperscalers.",
  },
  {
    title: "Tesla Faces Headwinds in Europe as EV Competition Intensifies",
    source: "Financial Times",
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    symbols: ["TSLA"],
    sentiment: "negative" as const,
    sentimentScore: 0.58,
    summary:
      "Tesla's European market share fell to 14% from 19% as BYD, Mercedes, and BMW launched competitive electric models at aggressive price points.",
  },
  {
    title: "Microsoft Azure Growth Reaccelerates to 29% as AI Workloads Surge",
    source: "The Wall Street Journal",
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    symbols: ["MSFT"],
    sentiment: "positive" as const,
    sentimentScore: 0.78,
    summary:
      "Microsoft's Azure cloud platform saw growth reaccelerate to 29% in the latest quarter, with AI services contributing 6 percentage points to growth.",
  },
  {
    title: "Retail Sales Beat Expectations, Consumer Spending Remains Resilient",
    source: "Associated Press",
    publishedAt: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString(),
    symbols: ["XRT", "AMZN"],
    sentiment: "neutral" as const,
    sentimentScore: 0.52,
    summary:
      "January retail sales rose 0.8% versus 0.5% expected, suggesting consumer spending remains healthy despite elevated interest rates.",
  },
];

export function NewsFeed({ symbol }: NewsFeedProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredNews = symbol
    ? mockNews.filter((n) => n.symbols.includes(symbol))
    : mockNews;

  return (
    <div className="space-y-4">
      {/* Category filter bar */}
      {!symbol && (
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                className={cn(
                  "h-7 px-3 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white shadow-[0_0_16px_rgba(108,92,231,0.3)]"
                    : "bg-surface text-text-secondary border border-border hover:text-text-primary hover:border-border"
                )}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* News grid */}
      {filteredNews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredNews.map((article, i) => (
            <div
              key={i}
              style={{
                animationDelay: `${i * 60}ms`,
                animation: "fadeSlideIn 0.4s ease-out both",
              }}
            >
              <NewsCard {...article} />
            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center">
          <p className="text-sm text-text-tertiary">
            No news articles found{symbol ? ` for ${symbol}` : ""}.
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
