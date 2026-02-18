"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface OptionsChainTableProps {
  symbol: string;
}

const mockOptions = [
  { strike: 215, callBid: 11.5, callAsk: 11.7, callVol: 8420, callOI: 24310, callDelta: 0.78, callGamma: 0.02, callTheta: -0.15, callVega: 0.28, putBid: 1.85, putAsk: 1.95, putVol: 3210, putOI: 15670, putDelta: -0.22, putGamma: 0.02, putTheta: -0.08, putVega: 0.28, itm: true },
  { strike: 220, callBid: 8.2, callAsk: 8.4, callVol: 12300, callOI: 31200, callDelta: 0.65, callGamma: 0.03, callTheta: -0.18, callVega: 0.32, putBid: 3.5, putAsk: 3.65, putVol: 5430, putOI: 22100, putDelta: -0.35, putGamma: 0.03, putTheta: -0.12, putVega: 0.32, itm: true },
  { strike: 225, callBid: 5.4, callAsk: 5.55, callVol: 18920, callOI: 42150, callDelta: 0.49, callGamma: 0.04, callTheta: -0.21, callVega: 0.35, putBid: 5.7, putAsk: 5.85, putVol: 7890, putOI: 28430, putDelta: -0.51, putGamma: 0.04, putTheta: -0.14, putVega: 0.35, itm: false },
  { strike: 230, callBid: 3.2, callAsk: 3.35, callVol: 15670, callOI: 38900, callDelta: 0.35, callGamma: 0.03, callTheta: -0.17, callVega: 0.31, putBid: 8.5, putAsk: 8.65, putVol: 4320, putOI: 19870, putDelta: -0.65, putGamma: 0.03, putTheta: -0.16, putVega: 0.31, itm: false },
  { strike: 235, callBid: 1.75, callAsk: 1.85, callVol: 9870, callOI: 25400, callDelta: 0.22, callGamma: 0.02, callTheta: -0.13, callVega: 0.26, putBid: 12.0, putAsk: 12.2, putVol: 2100, putOI: 12340, putDelta: -0.78, putGamma: 0.02, putTheta: -0.19, putVega: 0.26, itm: false },
  { strike: 240, callBid: 0.85, callAsk: 0.95, callVol: 15420, callOI: 18700, callDelta: 0.13, callGamma: 0.01, callTheta: -0.09, callVega: 0.19, putBid: 16.1, putAsk: 16.3, putVol: 890, putOI: 7650, putDelta: -0.87, putGamma: 0.01, putTheta: -0.22, putVega: 0.19, itm: false },
];

const expirations = ["Feb 21", "Feb 28", "Mar 7", "Mar 21", "Apr 17", "Jun 19"];

export function OptionsChainTable({ symbol }: OptionsChainTableProps) {
  const [selectedExpiration, setSelectedExpiration] = useState(expirations[3]);

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <h3 className="font-display text-lg font-semibold text-text-primary mb-3">
          Options Chain
        </h3>

        {/* Expiration selector pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {expirations.map((exp) => {
            const isActive = selectedExpiration === exp;
            return (
              <button
                key={exp}
                className={cn(
                  "h-7 px-3 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white shadow-[0_0_16px_rgba(108,92,231,0.3)]"
                    : "bg-surface text-text-secondary border border-border hover:text-text-primary hover:border-border"
                )}
                onClick={() => setSelectedExpiration(exp)}
              >
                {exp}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          {/* Column group headers */}
          <thead>
            <tr className="border-t border-border">
              <th colSpan={5} className="py-2 text-center">
                <span className="text-gain text-[11px] uppercase tracking-widest font-semibold">
                  Calls
                </span>
              </th>
              <th className="py-2 text-center bg-surface">
                <span className="text-text-secondary text-[11px] uppercase tracking-widest font-semibold">
                  Strike
                </span>
              </th>
              <th colSpan={5} className="py-2 text-center">
                <span className="text-loss text-[11px] uppercase tracking-widest font-semibold">
                  Puts
                </span>
              </th>
            </tr>
            <tr className="border-t border-border">
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Bid</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Ask</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Vol</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Delta</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Theta</th>
              <th className="py-1.5 px-2 text-center bg-surface text-[10px] uppercase tracking-wider text-text-secondary font-bold">$</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Bid</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Ask</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Vol</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Delta</th>
              <th className="py-1.5 px-2 text-right text-[10px] uppercase tracking-wider text-text-tertiary font-medium">Theta</th>
            </tr>
          </thead>
          <tbody>
            {mockOptions.map((opt) => (
              <tr
                key={opt.strike}
                className={cn(
                  "border-t border-border transition-colors duration-150",
                  "hover:bg-surface",
                  opt.itm && "bg-primary/[0.03]"
                )}
              >
                {/* Call side */}
                <td className="py-2.5 px-2 text-right font-mono text-text-primary bg-gain/[0.02]">
                  {opt.callBid.toFixed(2)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-text-primary bg-gain/[0.02]">
                  {opt.callAsk.toFixed(2)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-text-secondary">
                  {opt.callVol.toLocaleString()}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-text-secondary">
                  {opt.callDelta.toFixed(2)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-text-secondary">
                  {opt.callTheta.toFixed(2)}
                </td>

                {/* Strike */}
                <td className="py-2.5 px-2 text-center font-mono font-bold text-text-primary bg-surface border-x border-border">
                  {opt.strike}
                </td>

                {/* Put side */}
                <td className="py-2.5 px-2 text-right font-mono text-text-primary bg-loss/[0.02]">
                  {opt.putBid.toFixed(2)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-text-primary bg-loss/[0.02]">
                  {opt.putAsk.toFixed(2)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-text-secondary">
                  {opt.putVol.toLocaleString()}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-text-secondary">
                  {opt.putDelta.toFixed(2)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-text-secondary">
                  {opt.putTheta.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
