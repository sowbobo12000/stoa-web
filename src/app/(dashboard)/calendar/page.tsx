"use client";

import { useState, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  TrendingUp,
  BarChart3,
  Globe,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { apiClient } from "@/lib/api/client";

// ---------------------------------------------------------------------------
// Mock data (fallback when API unavailable)
// ---------------------------------------------------------------------------

const fallbackEconomicEvents = [
  {
    date: "Feb 17",
    time: "10:00 AM",
    event: "NAHB Housing Market Index",
    actual: "48",
    forecast: "47",
    previous: "47",
    impact: "medium" as const,
    country: "US",
  },
  {
    date: "Feb 18",
    time: "8:30 AM",
    event: "Empire State Manufacturing Index",
    actual: null,
    forecast: "-1.0",
    previous: "-12.6",
    impact: "medium" as const,
    country: "US",
  },
  {
    date: "Feb 18",
    time: "4:00 PM",
    event: "Treasury International Capital",
    actual: null,
    forecast: null,
    previous: "$159.4B",
    impact: "low" as const,
    country: "US",
  },
  {
    date: "Feb 19",
    time: "8:30 AM",
    event: "Building Permits",
    actual: null,
    forecast: "1.46M",
    previous: "1.48M",
    impact: "medium" as const,
    country: "US",
  },
  {
    date: "Feb 19",
    time: "8:30 AM",
    event: "Housing Starts",
    actual: null,
    forecast: "1.39M",
    previous: "1.50M",
    impact: "medium" as const,
    country: "US",
  },
  {
    date: "Feb 19",
    time: "2:00 PM",
    event: "FOMC Meeting Minutes",
    actual: null,
    forecast: null,
    previous: null,
    impact: "high" as const,
    country: "US",
  },
  {
    date: "Feb 20",
    time: "8:30 AM",
    event: "Initial Jobless Claims",
    actual: null,
    forecast: "215K",
    previous: "213K",
    impact: "high" as const,
    country: "US",
  },
  {
    date: "Feb 20",
    time: "8:30 AM",
    event: "Philadelphia Fed Manufacturing Index",
    actual: null,
    forecast: "8.0",
    previous: "44.3",
    impact: "medium" as const,
    country: "US",
  },
  {
    date: "Feb 21",
    time: "9:45 AM",
    event: "S&P Global Manufacturing PMI",
    actual: null,
    forecast: "51.5",
    previous: "51.2",
    impact: "high" as const,
    country: "US",
  },
  {
    date: "Feb 21",
    time: "10:00 AM",
    event: "Existing Home Sales",
    actual: null,
    forecast: "4.15M",
    previous: "4.24M",
    impact: "medium" as const,
    country: "US",
  },
];

const fallbackEarningsEvents = [
  { date: "Feb 18", symbol: "WMT", name: "Walmart Inc.", time: "Before Open", estimate: "$1.79", revenue: "$173.5B" },
  { date: "Feb 18", symbol: "MED", name: "Medifast Inc.", time: "Before Open", estimate: "$0.23", revenue: "$68.2M" },
  { date: "Feb 19", symbol: "BIDU", name: "Baidu Inc.", time: "After Close", estimate: "$2.41", revenue: "$4.78B" },
  { date: "Feb 19", symbol: "TOL", name: "Toll Brothers", time: "After Close", estimate: "$2.14", revenue: "$1.85B" },
  { date: "Feb 19", symbol: "ETSY", name: "Etsy Inc.", time: "After Close", estimate: "$1.28", revenue: "$845M" },
  { date: "Feb 20", symbol: "BKNG", name: "Booking Holdings", time: "After Close", estimate: "$36.82", revenue: "$5.12B" },
  { date: "Feb 20", symbol: "MRNA", name: "Moderna Inc.", time: "Before Open", estimate: "-$2.34", revenue: "$928M" },
  { date: "Feb 20", symbol: "RIVN", name: "Rivian Automotive", time: "After Close", estimate: "-$0.78", revenue: "$1.42B" },
  { date: "Feb 21", symbol: "DE", name: "Deere & Company", time: "Before Open", estimate: "$4.55", revenue: "$10.2B" },
  { date: "Feb 21", symbol: "DKNG", name: "DraftKings Inc.", time: "Before Open", estimate: "$0.15", revenue: "$1.38B" },
];

const impactColors = {
  high: { bg: "bg-loss/10", text: "text-loss", border: "border-loss/20" },
  medium: { bg: "bg-warning/10", text: "text-warning", border: "border-warning/20" },
  low: { bg: "bg-surface-elevated", text: "text-text-secondary", border: "border-border" },
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function CalendarPage() {
  const [activeTab, setActiveTab] = useState<"economic" | "earnings">("economic");
  const [economicEvents, setEconomicEvents] = useState(fallbackEconomicEvents);
  const [earningsEvents, setEarningsEvents] = useState(fallbackEarningsEvents);

  useEffect(() => {
    async function fetchCalendar() {
      try {
        const ecoResp = await apiClient.get<{ data: any[] }>("/calendar/economic");
        if (ecoResp.data && ecoResp.data.length > 0) {
          setEconomicEvents(ecoResp.data);
        }
      } catch {
        // Keep fallback
      }
      try {
        const earnResp = await apiClient.get<{ data: any[] }>("/calendar/earnings");
        if (earnResp.data && earnResp.data.length > 0) {
          setEarningsEvents(earnResp.data);
        }
      } catch {
        // Keep fallback
      }
    }
    fetchCalendar();
  }, []);

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/15">
            <CalendarIcon className="h-5 w-5 text-accent-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-text-primary">Calendar</h1>
            <p className="text-sm text-text-secondary mt-0.5">Financial events & earnings schedule</p>
          </div>
        </div>

        {/* Week navigator */}
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg bg-surface border border-border text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-all">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-4 py-1.5 rounded-lg bg-surface border border-border text-sm font-medium text-text-primary">
            Feb 17 — Feb 21, 2026
          </span>
          <button className="p-2 rounded-lg bg-surface border border-border text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-all">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-surface border border-border w-fit">
        <button
          onClick={() => setActiveTab("economic")}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
            ${
              activeTab === "economic"
                ? "bg-primary/20 text-accent-foreground border border-primary/20"
                : "text-text-secondary hover:text-text-secondary"
            }
          `}
        >
          <Globe className="h-4 w-4" />
          Economic Events
        </button>
        <button
          onClick={() => setActiveTab("earnings")}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
            ${
              activeTab === "earnings"
                ? "bg-primary/20 text-accent-foreground border border-primary/20"
                : "text-text-secondary hover:text-text-secondary"
            }
          `}
        >
          <BarChart3 className="h-4 w-4" />
          Earnings
        </button>
      </div>

      {/* Economic Events Tab */}
      {activeTab === "economic" && (
        <div className="rounded-2xl bg-surface border border-border overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-[80px_80px_1fr_80px_80px_80px_70px] gap-4 px-5 py-3 border-b border-border text-[10px] uppercase tracking-wider text-text-tertiary font-medium">
            <span>Date</span>
            <span>Time</span>
            <span>Event</span>
            <span className="text-right">Actual</span>
            <span className="text-right">Forecast</span>
            <span className="text-right">Previous</span>
            <span className="text-center">Impact</span>
          </div>

          {/* Rows */}
          {economicEvents.map((event, i) => {
            const impact = impactColors[event.impact];
            return (
              <div
                key={`${event.date}-${event.event}`}
                className="grid grid-cols-[80px_80px_1fr_80px_80px_80px_70px] gap-4 items-center px-5 py-3 border-b border-border/50 last:border-0 hover:bg-surface transition-all duration-200 animate-fade-in"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span className="text-xs text-text-secondary font-medium">{event.date}</span>
                <span className="text-xs font-mono text-text-tertiary">{event.time}</span>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-sm text-text-primary truncate">{event.event}</span>
                </div>
                <span className={`text-xs font-mono text-right font-semibold ${event.actual ? "text-gain" : "text-text-tertiary"}`}>
                  {event.actual || "—"}
                </span>
                <span className="text-xs font-mono text-right text-text-secondary">
                  {event.forecast || "—"}
                </span>
                <span className="text-xs font-mono text-right text-text-tertiary">
                  {event.previous || "—"}
                </span>
                <div className="flex justify-center">
                  <span
                    className={`
                      px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider
                      ${impact.bg} ${impact.text} border ${impact.border}
                    `}
                  >
                    {event.impact}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Earnings Tab */}
      {activeTab === "earnings" && (
        <div className="rounded-2xl bg-surface border border-border overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-[80px_80px_1fr_100px_100px_100px] gap-4 px-5 py-3 border-b border-border text-[10px] uppercase tracking-wider text-text-tertiary font-medium">
            <span>Date</span>
            <span>Symbol</span>
            <span>Company</span>
            <span className="text-center">Timing</span>
            <span className="text-right">EPS Est.</span>
            <span className="text-right">Revenue Est.</span>
          </div>

          {/* Rows */}
          {earningsEvents.map((event, i) => (
            <div
              key={`${event.date}-${event.symbol}`}
              className="grid grid-cols-[80px_80px_1fr_100px_100px_100px] gap-4 items-center px-5 py-3 border-b border-border/50 last:border-0 hover:bg-surface transition-all duration-200 animate-fade-in"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <span className="text-xs text-text-secondary font-medium">{event.date}</span>
              <span className="font-mono text-xs font-bold text-text-primary">{event.symbol}</span>
              <span className="text-sm text-text-secondary truncate">{event.name}</span>
              <div className="flex justify-center">
                <span
                  className={`
                    px-2 py-0.5 rounded-full text-[10px] font-medium
                    ${
                      event.time === "Before Open"
                        ? "bg-warning/10 text-warning border border-warning/20"
                        : "bg-primary/10 text-accent-foreground border border-primary/20"
                    }
                  `}
                >
                  {event.time}
                </span>
              </div>
              <span className={`text-xs font-mono text-right font-semibold ${event.estimate.startsWith("-") ? "text-loss" : "text-text-primary"}`}>
                {event.estimate}
              </span>
              <span className="text-xs font-mono text-right text-text-secondary">
                {event.revenue}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Legend */}
      {activeTab === "economic" && (
        <div className="flex items-center gap-4 text-[11px] text-text-tertiary">
          <span>Impact:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-loss" />
            <span>High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-warning" />
            <span>Medium</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-text-tertiary" />
            <span>Low</span>
          </div>
        </div>
      )}
    </div>
  );
}
