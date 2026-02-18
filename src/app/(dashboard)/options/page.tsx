"use client";

import { useState, useEffect } from "react";
import { BarChart3, Zap, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { apiClient } from "@/lib/api/client";

const symbols = ["AAPL", "TSLA", "NVDA", "META", "AMD"];

// Fallback data used when API is unavailable
const fallbackExpirations = ["Feb 21", "Feb 28", "Mar 7", "Mar 14", "Mar 21", "Apr 17"];

const fallbackChainData = [
  { callBid: 12.50, callAsk: 12.75, callVol: 3420, callOI: 8100, callDelta: 0.85, strike: 215, putBid: 0.45, putAsk: 0.52, putVol: 1230, putOI: 5400, putDelta: -0.15 },
  { callBid: 8.30, callAsk: 8.55, callVol: 5610, callOI: 12300, callDelta: 0.72, strike: 220, putBid: 1.20, putAsk: 1.35, putVol: 2450, putOI: 7800, putDelta: -0.28 },
  { callBid: 4.80, callAsk: 5.05, callVol: 8920, callOI: 15600, callDelta: 0.55, strike: 225, putBid: 2.70, putAsk: 2.90, putVol: 4100, putOI: 9200, putDelta: -0.45 },
  { callBid: 2.40, callAsk: 2.60, callVol: 12400, callOI: 18900, callDelta: 0.38, strike: 230, putBid: 5.30, putAsk: 5.55, putVol: 3800, putOI: 11400, putDelta: -0.62 },
  { callBid: 1.05, callAsk: 1.20, callVol: 6800, callOI: 14200, callDelta: 0.22, strike: 235, putBid: 8.90, putAsk: 9.15, putVol: 2100, putOI: 6500, putDelta: -0.78 },
  { callBid: 0.35, callAsk: 0.48, callVol: 3200, callOI: 9800, callDelta: 0.10, strike: 240, putBid: 13.20, putAsk: 13.50, putVol: 980, putOI: 4300, putDelta: -0.90 },
];

const fallbackUnusualActivity = [
  {
    symbol: "AAPL",
    type: "call" as const,
    strike: 240,
    expiration: "Mar 21",
    volume: 15420,
    openInterest: 3210,
    ratio: 4.8,
    premium: "$1.23M",
    sentiment: "bullish" as const,
  },
  {
    symbol: "TSLA",
    type: "put" as const,
    strike: 180,
    expiration: "Mar 14",
    volume: 8900,
    openInterest: 2100,
    ratio: 4.2,
    premium: "$890K",
    sentiment: "bearish" as const,
  },
  {
    symbol: "NVDA",
    type: "call" as const,
    strike: 800,
    expiration: "Apr 17",
    volume: 12300,
    openInterest: 4500,
    ratio: 2.7,
    premium: "$2.1M",
    sentiment: "bullish" as const,
  },
  {
    symbol: "META",
    type: "call" as const,
    strike: 620,
    expiration: "Mar 21",
    volume: 9400,
    openInterest: 2800,
    ratio: 3.4,
    premium: "$1.6M",
    sentiment: "bullish" as const,
  },
  {
    symbol: "AMD",
    type: "put" as const,
    strike: 140,
    expiration: "Feb 28",
    volume: 7200,
    openInterest: 1900,
    ratio: 3.8,
    premium: "$520K",
    sentiment: "bearish" as const,
  },
];

const formatPremium = (p: number) =>
  p >= 1000000
    ? `$${(p / 1000000).toFixed(1)}M`
    : p >= 1000
      ? `$${(p / 1000).toFixed(0)}K`
      : `$${p}`;

export default function OptionsPage() {
  const [symbol, setSymbol] = useState("AAPL");
  const [selectedExpiration, setSelectedExpiration] = useState("");
  const [chainType, setChainType] = useState<"all" | "calls" | "puts">("all");
  const [rawChainData, setRawChainData] = useState<any[]>([]);
  const [unusualActivity, setUnusualActivity] = useState<any[]>(fallbackUnusualActivity);
  const [expirations, setExpirations] = useState<string[]>(fallbackExpirations);
  const [underlyingPrice, setUnderlyingPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    async function fetchOptions() {
      setLoading(true);
      let chainFailed = false;

      try {
        const chainResp = await apiClient.get<{data: any}>(`/stocks/${symbol}/options/chain`, {
          params: { type: chainType === "all" ? undefined : chainType },
        });
        if (chainResp.data) {
          setRawChainData(chainResp.data.chain || []);
          setExpirations(chainResp.data.expirations || []);
          setUnderlyingPrice(chainResp.data.underlying_price || 0);
          if (chainResp.data.expirations?.length > 0 && !selectedExpiration) {
            setSelectedExpiration(chainResp.data.expirations[0]);
          }
          setUseFallback(false);
        }
      } catch (e) {
        console.error("Failed to fetch options chain", e);
        chainFailed = true;
        setRawChainData([]);
        setExpirations(fallbackExpirations);
        setUseFallback(true);
      }

      try {
        const unusualResp = await apiClient.get<{data: {unusual_activity: any[]}}>(`/stocks/${symbol}/options/unusual`);
        if (unusualResp.data?.unusual_activity) {
          setUnusualActivity(
            unusualResp.data.unusual_activity.map((a: any) => ({
              symbol: a.symbol,
              type: a.type,
              strike: a.strike,
              expiration: a.expiration,
              volume: a.volume,
              openInterest: a.open_interest,
              ratio: a.volume_oi_ratio,
              premium: typeof a.premium === "number" ? formatPremium(a.premium) : a.premium,
              sentiment: a.sentiment,
            }))
          );
        }
      } catch (e) {
        console.error("Failed to fetch unusual activity", e);
        if (chainFailed) {
          setUnusualActivity(fallbackUnusualActivity);
        }
      }

      setLoading(false);
    }
    fetchOptions();
  }, [symbol, chainType]);

  // Group contracts by strike for paired call/put display
  const pairedRows = useFallback
    ? fallbackChainData
    : (() => {
        const groupedByStrike = new Map<number, {call?: any; put?: any}>();
        rawChainData.forEach((contract) => {
          const existing = groupedByStrike.get(contract.strike) || {};
          if (contract.type === "call") existing.call = contract;
          else existing.put = contract;
          groupedByStrike.set(contract.strike, existing);
        });
        return Array.from(groupedByStrike.entries())
          .sort(([a], [b]) => a - b)
          .map(([strike, { call, put }]) => ({
            strike,
            callBid: call?.bid || 0,
            callAsk: call?.ask || 0,
            callVol: call?.volume || 0,
            callOI: call?.open_interest || 0,
            callDelta: call?.greeks?.delta || 0,
            putBid: put?.bid || 0,
            putAsk: put?.ask || 0,
            putVol: put?.volume || 0,
            putOI: put?.open_interest || 0,
            putDelta: put?.greeks?.delta || 0,
          }));
      })();

  const atmStrike = useFallback
    ? 225
    : pairedRows.length > 0
      ? pairedRows.reduce((closest, row) =>
          Math.abs(row.strike - underlyingPrice) < Math.abs(closest.strike - underlyingPrice)
            ? row
            : closest
        ).strike
      : 0;

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Title */}
      <div
        className="flex items-center gap-3 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out forwards" }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C5CE7]/10 border border-[#6C5CE7]/20">
          <BarChart3 className="h-5 w-5 text-accent-foreground" />
        </div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Options</h1>
      </div>

      {/* Symbol Selector */}
      <div className="flex gap-2 flex-wrap">
        {symbols.map((s) => (
          <button
            key={s}
            onClick={() => {
              setSymbol(s);
              setSelectedExpiration("");
            }}
            className={`px-4 py-2 rounded-xl text-sm font-mono font-semibold transition-all duration-200 ${
              symbol === s
                ? "bg-primary/15 text-accent-foreground border border-[#6C5CE7]/30 shadow-[0_0_12px_rgba(108,92,231,0.15)]"
                : "bg-surface text-text-secondary border border-border hover:border-border hover:text-text-primary"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Options Chain Section */}
      <div
        className="glass-card rounded-2xl p-6 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 100ms forwards" }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-display font-semibold text-lg text-text-primary">Options Chain</h2>

          {/* Call/Put Toggle */}
          <div className="flex items-center bg-surface border border-border rounded-xl p-1">
            {(["all", "calls", "puts"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setChainType(type)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                  chainType === type
                    ? type === "calls"
                      ? "bg-[#00F0FF]/10 text-gain border border-[#00F0FF]/20"
                      : type === "puts"
                        ? "bg-[#FF3B7A]/10 text-loss border border-[#FF3B7A]/20"
                        : "bg-surface-elevated text-text-primary border border-border"
                    : "text-text-secondary hover:text-text-primary border border-transparent"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Expiration Selector */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {expirations.map((exp) => (
            <button
              key={exp}
              onClick={() => setSelectedExpiration(exp)}
              className={`px-4 py-2 rounded-xl text-sm font-mono whitespace-nowrap transition-all duration-200 ${
                selectedExpiration === exp
                  ? "bg-primary/15 text-accent-foreground border border-[#6C5CE7]/30 shadow-[0_0_12px_rgba(108,92,231,0.15)]"
                  : "bg-surface text-text-secondary border border-border hover:border-border hover:text-text-primary"
              }`}
            >
              {exp}
            </button>
          ))}
        </div>

        {/* Chain Table */}
        {pairedRows.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {(chainType === "all" || chainType === "calls") && (
                    <>
                      <th className="py-3 px-2 text-left text-gain/70 font-medium text-xs uppercase tracking-wider">Delta</th>
                      <th className="py-3 px-2 text-right text-gain/70 font-medium text-xs uppercase tracking-wider">OI</th>
                      <th className="py-3 px-2 text-right text-gain/70 font-medium text-xs uppercase tracking-wider">Vol</th>
                      <th className="py-3 px-2 text-right text-gain/70 font-medium text-xs uppercase tracking-wider">Ask</th>
                      <th className="py-3 px-2 text-right text-gain/70 font-medium text-xs uppercase tracking-wider">Bid</th>
                    </>
                  )}
                  <th className="py-3 px-4 text-center text-text-primary font-semibold text-xs uppercase tracking-wider bg-surface">Strike</th>
                  {(chainType === "all" || chainType === "puts") && (
                    <>
                      <th className="py-3 px-2 text-left text-loss/70 font-medium text-xs uppercase tracking-wider">Bid</th>
                      <th className="py-3 px-2 text-left text-loss/70 font-medium text-xs uppercase tracking-wider">Ask</th>
                      <th className="py-3 px-2 text-left text-loss/70 font-medium text-xs uppercase tracking-wider">Vol</th>
                      <th className="py-3 px-2 text-left text-loss/70 font-medium text-xs uppercase tracking-wider">OI</th>
                      <th className="py-3 px-2 text-right text-loss/70 font-medium text-xs uppercase tracking-wider">Delta</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {pairedRows.map((row, i) => {
                  const isATM = row.strike === atmStrike;
                  return (
                    <tr
                      key={row.strike}
                      className={`border-b border-border/50 transition-colors hover:bg-surface ${
                        isATM ? "bg-primary/[0.06] border-l-2 border-l-primary" : ""
                      }`}
                    >
                      {(chainType === "all" || chainType === "calls") && (
                        <>
                          <td className="py-3 px-2 font-mono text-gain/60 text-xs">{row.callDelta.toFixed(2)}</td>
                          <td className="py-3 px-2 text-right font-mono text-text-secondary text-xs">{row.callOI.toLocaleString()}</td>
                          <td className="py-3 px-2 text-right font-mono text-text-secondary text-xs">{row.callVol.toLocaleString()}</td>
                          <td className="py-3 px-2 text-right font-mono text-gain text-xs">{row.callAsk.toFixed(2)}</td>
                          <td className="py-3 px-2 text-right font-mono text-gain text-xs">{row.callBid.toFixed(2)}</td>
                        </>
                      )}
                      <td className={`py-3 px-4 text-center font-mono font-semibold bg-surface ${isATM ? "text-accent-foreground" : "text-text-primary"}`}>
                        ${row.strike}
                        {isATM && (
                          <span className="ml-2 text-[10px] text-accent-foreground/60 uppercase tracking-widest">atm</span>
                        )}
                      </td>
                      {(chainType === "all" || chainType === "puts") && (
                        <>
                          <td className="py-3 px-2 font-mono text-loss text-xs">{row.putBid.toFixed(2)}</td>
                          <td className="py-3 px-2 font-mono text-loss text-xs">{row.putAsk.toFixed(2)}</td>
                          <td className="py-3 px-2 font-mono text-text-secondary text-xs">{row.putVol.toLocaleString()}</td>
                          <td className="py-3 px-2 font-mono text-text-secondary text-xs">{row.putOI.toLocaleString()}</td>
                          <td className="py-3 px-2 text-right font-mono text-loss/60 text-xs">{row.putDelta.toFixed(2)}</td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : loading ? (
          <div className="text-center py-12">
            <p className="text-sm text-text-secondary">Loading options chain...</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <BarChart3 className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <h3 className="font-display font-semibold text-text-primary text-lg">No options data available</h3>
            <p className="text-sm text-text-secondary mt-1">Options chain data is not available for {symbol}</p>
          </div>
        )}
      </div>

      {/* Unusual Activity Section */}
      <div
        className="glass-card rounded-2xl p-6 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 200ms forwards" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <Zap className="h-5 w-5 text-warning" />
          <h2 className="font-display font-semibold text-lg text-text-primary">Unusual Activity</h2>
        </div>

        <div className="space-y-3">
          {unusualActivity.map((activity, i) => {
            const isBullish = activity.sentiment === "bullish";
            const maxVolume = Math.max(...unusualActivity.map((a) => a.volume));
            const volumePercent = (activity.volume / maxVolume) * 100;

            return (
              <div
                key={i}
                className="relative bg-surface border border-border rounded-xl p-4 hover:border-border transition-all duration-200 opacity-0 overflow-hidden"
                style={{ animation: `fadeSlideUp 0.5s ease-out ${300 + i * 100}ms forwards` }}
              >
                {/* Volume bar visualization */}
                <div
                  className={`absolute inset-y-0 left-0 opacity-[0.04] ${isBullish ? "bg-gain" : "bg-loss"}`}
                  style={{ width: `${volumePercent}%` }}
                />

                <div className="relative flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {/* Symbol badge */}
                    <div className={`flex h-10 w-16 items-center justify-center rounded-lg font-mono font-semibold text-sm ${
                      isBullish
                        ? "bg-gain/10 text-gain border border-gain/20"
                        : "bg-loss/10 text-loss border border-loss/20"
                    }`}>
                      {activity.symbol}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded-md ${
                          activity.type === "call"
                            ? "bg-gain/10 text-gain"
                            : "bg-loss/10 text-loss"
                        }`}>
                          {activity.type}
                        </span>
                        <span className="font-mono text-sm text-text-primary">${activity.strike}</span>
                        <span className="text-text-secondary text-xs">exp {activity.expiration}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-xs text-text-secondary">
                          Vol <span className="font-mono text-text-primary">{activity.volume.toLocaleString()}</span>
                        </span>
                        <span className="text-xs text-text-secondary">
                          OI <span className="font-mono text-text-primary">{activity.openInterest.toLocaleString()}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-mono text-sm text-text-primary">{activity.premium}</div>
                      <div className={`text-xs font-mono mt-0.5 ${
                        activity.ratio >= 3 ? "text-warning" : "text-text-secondary"
                      }`}>
                        {activity.ratio.toFixed(1)}x Vol/OI
                      </div>
                    </div>

                    <div className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg ${
                      isBullish
                        ? "bg-gain/10 text-gain"
                        : "bg-loss/10 text-loss"
                    }`}>
                      {isBullish ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {activity.sentiment}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
