import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WatchlistState {
  symbols: string[];
  activeWatchlistId: string | null;
  addSymbol: (symbol: string) => void;
  removeSymbol: (symbol: string) => void;
  reorderSymbols: (symbols: string[]) => void;
  setActiveWatchlist: (id: string | null) => void;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      symbols: ["AAPL", "GOOGL", "MSFT", "AMZN", "TSLA", "NVDA", "META"],
      activeWatchlistId: null,
      addSymbol: (symbol) =>
        set((state) => ({
          symbols: state.symbols.includes(symbol.toUpperCase())
            ? state.symbols
            : [...state.symbols, symbol.toUpperCase()],
        })),
      removeSymbol: (symbol) =>
        set((state) => ({
          symbols: state.symbols.filter((s) => s !== symbol.toUpperCase()),
        })),
      reorderSymbols: (symbols) => set({ symbols }),
      setActiveWatchlist: (id) => set({ activeWatchlistId: id }),
    }),
    {
      name: "stoa-watchlist",
    }
  )
);
