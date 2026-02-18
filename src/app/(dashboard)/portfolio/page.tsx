"use client";

import { useState, useEffect } from "react";
import {
  PieChart,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  BarChart3,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { getPortfolios, getHoldings } from "@/lib/api/portfolio";
import type { Portfolio, Holding } from "@/types/portfolio";
import { HoldingsTable } from "@/components/portfolio/holdings-table";
import { PieChartComponent } from "@/components/charts/pie-chart";
import { LineChartComponent } from "@/components/charts/line-chart";

export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  useEffect(() => {
    async function fetchPortfolio() {
      try {
        const pList = await getPortfolios();
        if (pList && pList.length > 0) {
          setPortfolios(pList);
          const h = await getHoldings(pList[0].id);
          if (h) setHoldings(h);
        }
      } catch (e) {
        console.error("Failed to fetch portfolio", e);
      } finally {
        setLoading(false);
      }
    }
    if (session) fetchPortfolio();
    else setLoading(false);
  }, [session]);

  const portfolio = portfolios[0];
  const totalValue = portfolio?.total_value || 0;
  const dayChange = portfolio?.day_change || 0;
  const dayChangePercent = portfolio?.day_change_percent || 0;
  const totalGainPercent = portfolio?.total_gain_percent || 0;
  const totalGain = portfolio?.total_gain || 0;
  const holdingsCount = portfolio?.holdings_count || 0;
  const isDayPositive = dayChange >= 0;
  const isTotalPositive = totalGain >= 0;

  if (loading) {
    return (
      <div className="p-4 lg:p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
            <PieChart className="h-5 w-5 text-accent-foreground" />
          </div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Portfolio</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-6 animate-pulse"
            >
              <div className="h-4 w-24 rounded bg-surface-elevated mb-3" />
              <div className="h-8 w-40 rounded bg-surface-elevated mb-2" />
              <div className="h-3 w-20 rounded bg-surface-elevated" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 glass-card rounded-2xl p-6 animate-pulse">
            <div className="h-6 w-32 rounded bg-surface-elevated mb-6" />
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-10 rounded bg-surface-elevated" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 animate-pulse">
              <div className="h-6 w-28 rounded bg-surface-elevated mb-4" />
              <div className="h-40 rounded bg-surface-elevated" />
            </div>
            <div className="glass-card rounded-2xl p-6 animate-pulse">
              <div className="h-6 w-32 rounded bg-surface-elevated mb-4" />
              <div className="h-40 rounded bg-surface-elevated" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Title */}
      <div
        className="flex items-center gap-3 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out forwards" }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
          <PieChart className="h-5 w-5 text-accent-foreground" />
        </div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Portfolio</h1>
      </div>

      {/* Summary Cards - Bento Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Value */}
        <div
          className="glass-card rounded-2xl p-6 opacity-0"
          style={{ animation: "fadeSlideUp 0.5s ease-out 100ms forwards" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Wallet className="h-4 w-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">Total Value</span>
          </div>
          <p className="font-mono text-3xl font-bold text-text-primary tracking-tight">
            ${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg ${isDayPositive ? "bg-gain/10 border border-gain/20" : "bg-loss/10 border border-loss/20"}`}>
              {isDayPositive ? <ArrowUpRight className="h-3 w-3 text-gain" /> : <ArrowDownRight className="h-3 w-3 text-loss" />}
              <span className={`text-xs font-mono ${isDayPositive ? "text-gain" : "text-loss"}`}>{isDayPositive ? "+" : ""}{dayChangePercent.toFixed(2)}%</span>
            </div>
            <span className="text-xs text-text-tertiary">today</span>
          </div>
        </div>

        {/* Day P&L */}
        <div
          className="glass-card rounded-2xl p-6 opacity-0"
          style={{ animation: "fadeSlideUp 0.5s ease-out 200ms forwards" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-4 w-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">Day P&L</span>
          </div>
          <p className={`font-mono text-2xl font-bold tracking-tight ${isDayPositive ? "text-gain" : "text-loss"}`}>
            {isDayPositive ? "+" : ""}${Math.abs(dayChange).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-1 mt-2">
            <div className="h-1 flex-1 rounded-full bg-surface-elevated overflow-hidden">
              <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-gain/40 to-gain" />
            </div>
            <span className="text-xs font-mono text-text-secondary ml-2">vs avg</span>
          </div>
        </div>

        {/* Total Return */}
        <div
          className="glass-card rounded-2xl p-6 opacity-0"
          style={{ animation: "fadeSlideUp 0.5s ease-out 300ms forwards" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="h-4 w-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">Total Return</span>
          </div>
          <div className="flex items-end gap-3">
            <p className={`font-mono text-2xl font-bold tracking-tight ${isTotalPositive ? "text-gain" : "text-loss"}`}>
              {isTotalPositive ? "+" : ""}{totalGainPercent.toFixed(1)}%
            </p>
            <span className="font-mono text-sm text-text-secondary mb-0.5">${Math.abs(totalGain).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          {/* Mini sparkline */}
          <div className="flex items-end gap-[2px] mt-3 h-8">
            {[35, 42, 38, 45, 50, 48, 55, 60, 58, 62, 65, 70, 68, 72, 75, 78, 82, 80, 85, 88].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-gain/20 to-gain/60"
                style={{ height: `${(h / 88) * 100}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bento Grid - Holdings + Allocation + Performance */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Holdings Table */}
        <div
          className="xl:col-span-2 glass-card rounded-2xl p-6 opacity-0"
          style={{ animation: "fadeSlideUp 0.5s ease-out 400ms forwards" }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-lg text-text-primary">Holdings</h2>
            <span className="text-xs text-text-tertiary font-mono">{holdingsCount} position{holdingsCount !== 1 ? "s" : ""}</span>
          </div>
          <HoldingsTable />
        </div>

        {/* Right Column - Allocation + Performance */}
        <div className="space-y-6">
          {/* Allocation Chart */}
          <div
            className="glass-card rounded-2xl p-6 opacity-0"
            style={{ animation: "fadeSlideUp 0.5s ease-out 500ms forwards" }}
          >
            <h2 className="font-display font-semibold text-lg text-text-primary mb-4">Allocation</h2>
            <PieChartComponent />
          </div>

          {/* Performance Chart */}
          <div
            className="glass-card rounded-2xl p-6 opacity-0"
            style={{ animation: "fadeSlideUp 0.5s ease-out 600ms forwards" }}
          >
            <h2 className="font-display font-semibold text-lg text-text-primary mb-4">Performance</h2>
            <LineChartComponent />
          </div>
        </div>
      </div>
    </div>
  );
}
