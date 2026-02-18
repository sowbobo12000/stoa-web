"use client";

import { use, useState, useEffect } from "react";
import { CandlestickChart } from "@/components/charts/candlestick-chart";
import { PriceHeader } from "@/components/stock/price-header";
import { KeyStats } from "@/components/stock/key-stats";
import { AIAnalysisCard } from "@/components/stock/ai-analysis-card";
import { NewsFeed } from "@/components/news/news-feed";
import { getFinancials } from "@/lib/api/stocks";
import type { FinancialFiling } from "@/types/stock";
import { Brain, Lock, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface StockPageProps {
  params: Promise<{ symbol: string }>;
}

// ---------------------------------------------------------------------------
// Tab definitions
// ---------------------------------------------------------------------------

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "financials", label: "Financials" },
  { id: "news", label: "News" },
  { id: "options", label: "Options" },
] as const;

type TabId = (typeof TABS)[number]["id"];


// ---------------------------------------------------------------------------
// Glass card helper (local to this page)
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
      className={cn(
        "bg-surface backdrop-blur-xl",
        "border border-border",
        "rounded-2xl",
        "shadow-[inset_0_1px_0_var(--glass-inset)]",
        "transition-all duration-300 ease-out",
        "hover:border-border",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Glass pill tabs
// ---------------------------------------------------------------------------

function GlassPillTabs({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (tab: TabId) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-surface border border-border">
      {TABS.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C5CE7]/50",
              isActive
                ? "bg-surface text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_8px_rgba(0,0,0,0.2)]"
                : "text-text-secondary hover:text-text-secondary hover:bg-surface"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tab: Overview - KeyStats rendered as flowing glass pills
// ---------------------------------------------------------------------------

function OverviewTab({ symbol }: { symbol: string }) {
  return (
    <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
      <KeyStats symbol={symbol} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tab: Financials - Glass stat cards with gradient accents
// ---------------------------------------------------------------------------

function FinancialsTab({ symbol }: { symbol: string }) {
  const [filings, setFilings] = useState<FinancialFiling[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFinancials() {
      try {
        const data = await getFinancials(symbol, { period: "quarterly", statement: "income", limit: 1 });
        if (data?.filings) setFilings(data.filings);
      } catch (e) {
        console.error("Failed to fetch financials", e);
      } finally {
        setLoading(false);
      }
    }
    fetchFinancials();
  }, [symbol]);

  const latest = filings[0];
  const financialStats = latest
    ? [
        { label: "Revenue", value: `$${(latest.revenue / 1e9).toFixed(2)}B`, accent: "primary" },
        { label: "Net Income", value: `$${(latest.net_income / 1e9).toFixed(2)}B`, accent: "cyan" },
        { label: "EPS (Diluted)", value: `$${latest.eps_diluted.toFixed(2)}`, accent: "primary" },
        { label: "Gross Margin", value: `${(latest.gross_margin * 100).toFixed(1)}%`, accent: "cyan" },
        { label: "Operating Margin", value: `${(latest.operating_margin * 100).toFixed(1)}%`, accent: "primary" },
        { label: "Net Margin", value: `${(latest.net_margin * 100).toFixed(1)}%`, accent: "cyan" },
        { label: "EBITDA", value: `$${(latest.ebitda / 1e9).toFixed(2)}B`, accent: "primary" },
        { label: "R&D Expense", value: `$${(latest.research_development / 1e9).toFixed(2)}B`, accent: "cyan" },
      ]
    : [];

  return (
    <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
      <GlassCard>
        <div className="p-6">
          <h3 className="font-display text-lg font-semibold text-text-primary mb-5">
            Financial Statements
          </h3>

          {loading && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="relative overflow-hidden rounded-xl bg-surface border border-border p-4"
                >
                  <div className="w-20 h-2.5 rounded bg-surface animate-pulse mb-2" />
                  <div className="w-16 h-4 rounded bg-surface animate-pulse" />
                </div>
              ))}
            </div>
          )}

          {!loading && financialStats.length === 0 && (
            <p className="text-sm text-text-tertiary text-center py-8">
              No financial data available.
            </p>
          )}

          {!loading && financialStats.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {financialStats.map((stat, i) => {
                const accentColor =
                  stat.accent === "cyan" ? "#00F0FF" : "#6C5CE7";
                return (
                  <div
                    key={stat.label}
                    className="relative overflow-hidden rounded-xl bg-surface border border-border p-4 animate-slide-up"
                    style={{ animationDelay: `${150 + i * 50}ms` }}
                  >
                    {/* Top accent line */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[1px] opacity-40"
                      style={{
                        background: `linear-gradient(to right, ${accentColor}, transparent)`,
                      }}
                    />
                    <p className="text-xs uppercase tracking-wider text-text-secondary mb-1.5">
                      {stat.label}
                    </p>
                    <p className="text-base font-mono font-bold text-text-primary">
                      {stat.value}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tab: News
// ---------------------------------------------------------------------------

function NewsTab({ symbol }: { symbol: string }) {
  return (
    <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
      <NewsFeed symbol={symbol} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tab: Options (premium upgrade card)
// ---------------------------------------------------------------------------

function OptionsTab({ symbol }: { symbol: string }) {
  return (
    <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
      <GlassCard className="relative overflow-hidden">
        {/* Gradient shimmer background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#6C5CE7]/5 via-transparent to-[#A29BFE]/5 pointer-events-none" />

        <div className="relative p-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6C5CE7]/20 to-[#A29BFE]/20 border border-[#6C5CE7]/20 mb-4">
            <Lock className="h-6 w-6 text-accent-foreground" />
          </div>

          <h3 className="font-display text-xl font-bold text-text-primary mb-2">
            Options Chain
          </h3>
          <p className="text-sm text-text-secondary max-w-md mx-auto mb-5 leading-relaxed">
            Unlock full options chain data for {symbol} with real-time Greeks,
            unusual activity alerts, and AI-powered options flow analysis.
          </p>

          <button className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white text-sm font-semibold shadow-[0_0_24px_rgba(108,92,231,0.3)] hover:shadow-[0_0_32px_rgba(108,92,231,0.5)] transition-all duration-300 hover:translate-y-[-1px]">
            <Sparkles className="h-4 w-4" />
            Upgrade to Pro
          </button>

          <p className="text-[10px] text-text-tertiary mt-3">
            Starting at $29.99/month
          </p>
        </div>
      </GlassCard>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main page component
// ---------------------------------------------------------------------------

export default function StockPage({ params }: StockPageProps) {
  const { symbol } = use(params);
  const upperSymbol = symbol.toUpperCase();
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Price Header */}
      <div className="animate-slide-up" style={{ animationDelay: "0ms" }}>
        <PriceHeader symbol={upperSymbol} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* ---- Left column (chart + tabs) ---- */}
        <div className="xl:col-span-2 space-y-6">
          {/* Chart in a borderless glass card */}
          <div
            className="animate-slide-up"
            style={{ animationDelay: "100ms" }}
          >
            <CandlestickChart symbol={upperSymbol} />
          </div>

          {/* Glass pill tabs */}
          <div
            className="animate-slide-up"
            style={{ animationDelay: "200ms" }}
          >
            <GlassPillTabs active={activeTab} onChange={setActiveTab} />
          </div>

          {/* Tab content */}
          <div>
            {activeTab === "overview" && (
              <OverviewTab symbol={upperSymbol} />
            )}
            {activeTab === "financials" && <FinancialsTab symbol={upperSymbol} />}
            {activeTab === "news" && <NewsTab symbol={upperSymbol} />}
            {activeTab === "options" && <OptionsTab symbol={upperSymbol} />}
          </div>
        </div>

        {/* ---- Right sidebar: AI Analysis ---- */}
        <div
          className="space-y-6 animate-slide-up"
          style={{ animationDelay: "300ms" }}
        >
          <GlassCard className="relative overflow-hidden">
            {/* Gradient accent left edge */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#6C5CE7] to-[#A29BFE]" />

            {/* Shimmer on the left edge */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] overflow-hidden">
              <div
                className="w-full h-16 bg-gradient-to-b from-transparent via-white/40 to-transparent animate-shimmer"
                style={{ animationDuration: "3s" }}
              />
            </div>

            {/* Header overlay */}
            <div className="p-5 pl-6 pb-0">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/15">
                  <Brain className="h-4 w-4 text-accent-foreground" />
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-text-primary">
                    Stoa AI Analysis
                  </h2>
                  <p className="text-[10px] text-text-tertiary uppercase tracking-wider">
                    {upperSymbol}
                  </p>
                </div>
              </div>
            </div>

            {/* Actual AI Analysis Card content (rendered inside this glass shell) */}
            <div className="[&>div]:border-0 [&>div]:bg-transparent [&>div]:shadow-none [&>div]:backdrop-blur-none [&>div]:rounded-none [&>div]:hover:border-0 [&>div]:hover:translate-y-0 [&>div]:hover:shadow-none [&>div>div:first-child]:hidden">
              <AIAnalysisCard symbol={upperSymbol} />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
