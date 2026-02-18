"use client";

import { useEffect, useState } from "react";
import { useWebSocket } from "./use-websocket";
import type { Quote } from "@/types/stock";
import type { WebSocketMessage } from "@/lib/ws/messages";

export function useStockQuote(symbol: string) {
  const ws = useWebSocket();
  const [quote, setQuote] = useState<Quote | null>(null);

  useEffect(() => {
    ws.subscribe([symbol]);

    const unsub = ws.onMessage((msg: WebSocketMessage) => {
      if (
        msg.type === "quote" &&
        msg.data.symbol === symbol
      ) {
        setQuote({
          symbol: msg.data.symbol,
          price: msg.data.price,
          change: msg.data.change,
          changePercent: msg.data.change_percent,
          volume: msg.data.volume,
          bid: msg.data.bid,
          ask: msg.data.ask,
          vwap: msg.data.vwap,
          updatedAt: new Date(msg.timestamp),
        });
      }
    });

    return () => {
      ws.unsubscribe([symbol]);
      unsub();
    };
  }, [symbol, ws]);

  return { quote };
}
