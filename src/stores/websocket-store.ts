import { create } from "zustand";
import type { ConnectionStatus } from "@/lib/ws/client";
import type { Quote } from "@/types/stock";

interface WebSocketState {
  status: ConnectionStatus;
  quotes: Record<string, Quote>;
  subscribedChannels: string[];
  setStatus: (status: ConnectionStatus) => void;
  updateQuote: (symbol: string, quote: Quote) => void;
  addChannel: (channel: string) => void;
  removeChannel: (channel: string) => void;
  clearChannels: () => void;
}

export const useWebSocketStore = create<WebSocketState>()((set) => ({
  status: "disconnected",
  quotes: {},
  subscribedChannels: [],
  setStatus: (status) => set({ status }),
  updateQuote: (symbol, quote) =>
    set((state) => ({
      quotes: { ...state.quotes, [symbol]: quote },
    })),
  addChannel: (channel) =>
    set((state) => ({
      subscribedChannels: state.subscribedChannels.includes(channel)
        ? state.subscribedChannels
        : [...state.subscribedChannels, channel],
    })),
  removeChannel: (channel) =>
    set((state) => ({
      subscribedChannels: state.subscribedChannels.filter(
        (c) => c !== channel
      ),
    })),
  clearChannels: () => set({ subscribedChannels: [] }),
}));
