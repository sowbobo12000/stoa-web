import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SearchResult } from "@/types/stock";

interface SearchState {
  query: string;
  results: SearchResult[];
  recentSearches: string[];
  isSearching: boolean;
  setQuery: (query: string) => void;
  setResults: (results: SearchResult[]) => void;
  addRecentSearch: (symbol: string) => void;
  clearRecentSearches: () => void;
  setIsSearching: (searching: boolean) => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      query: "",
      results: [],
      recentSearches: [],
      isSearching: false,
      setQuery: (query) => set({ query }),
      setResults: (results) => set({ results }),
      addRecentSearch: (symbol) =>
        set((state) => {
          const filtered = state.recentSearches.filter((s) => s !== symbol);
          return {
            recentSearches: [symbol, ...filtered].slice(0, 10),
          };
        }),
      clearRecentSearches: () => set({ recentSearches: [] }),
      setIsSearching: (isSearching) => set({ isSearching }),
    }),
    {
      name: "stoa-search",
      partialize: (state) => ({ recentSearches: state.recentSearches }),
    }
  )
);
