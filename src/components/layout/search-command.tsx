"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, TrendingUp, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";
import { useSearchStore } from "@/stores/search-store";
import { useTranslation } from "@/i18n";
import { useDebounce } from "@/hooks/use-debounce";
import { useKeyboardShortcut } from "@/hooks/use-keyboard-shortcut";
import { searchStocks } from "@/lib/api/stocks";

export function SearchCommand() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const { commandPaletteOpen, closeCommandPalette } = useUIStore();
  const { t } = useTranslation();
  const {
    query,
    setQuery,
    results,
    setResults,
    recentSearches,
    addRecentSearch,
    isSearching,
    setIsSearching,
  } = useSearchStore();

  const debouncedQuery = useDebounce(query, 300);

  useKeyboardShortcut("k", true, () => {
    useUIStore.getState().toggleCommandPalette();
  });

  useEffect(() => {
    if (commandPaletteOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.length < 1) {
      setResults([]);
      return;
    }

    let cancelled = false;
    setIsSearching(true);

    searchStocks(debouncedQuery)
      .then((data) => {
        if (!cancelled) {
          setResults(data);
        }
      })
      .catch(() => {
        if (!cancelled) setResults([]);
      })
      .finally(() => {
        if (!cancelled) setIsSearching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, setResults, setIsSearching]);

  const handleSelect = useCallback(
    (symbol: string) => {
      addRecentSearch(symbol);
      setQuery("");
      closeCommandPalette();
      router.push(`/stocks/${symbol}`);
    },
    [addRecentSearch, setQuery, closeCommandPalette, router]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      closeCommandPalette();
    }
  };

  if (!commandPaletteOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      <div
        className="fixed inset-0 bg-[var(--color-overlay-bg)] backdrop-blur-sm"
        onClick={closeCommandPalette}
      />

      <div className="relative z-50 w-full max-w-lg rounded-xl border border-border bg-[var(--color-dropdown-bg)] backdrop-blur-xl shadow-2xl animate-slide-up">
        <div className="flex items-center border-b border-border px-4">
          <Search className="h-5 w-5 text-text-secondary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("search.placeholder")}
            className="flex-1 bg-transparent px-3 py-4 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X className="h-4 w-4 text-text-secondary" />
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto py-2">
          {isSearching && (
            <div className="px-4 py-8 text-center text-sm text-text-secondary">
              {t("common.loading")}
            </div>
          )}

          {!isSearching && results && results.length > 0 && (
            <div>
              <p className="px-4 py-1.5 text-xs font-semibold text-text-secondary">
                {t("search.stocks")}
              </p>
              {results.map((result) => (
                <button
                  key={result.symbol}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-surface-elevated transition-colors"
                  onClick={() => handleSelect(result.symbol)}
                >
                  <TrendingUp className="h-4 w-4 text-text-secondary" />
                  <div className="flex-1">
                    <span className="font-medium text-text-primary">
                      {result.symbol}
                    </span>
                    <span className="ml-2 text-sm text-text-secondary">
                      {result.name}
                    </span>
                  </div>
                  <span className="text-xs text-text-secondary">
                    {result.exchange}
                  </span>
                </button>
              ))}
            </div>
          )}

          {!isSearching && !query && recentSearches.length > 0 && (
            <div>
              <p className="px-4 py-1.5 text-xs font-semibold text-text-secondary">
                {t("search.recentSearches")}
              </p>
              {recentSearches.map((symbol) => (
                <button
                  key={symbol}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-surface-elevated transition-colors"
                  onClick={() => handleSelect(symbol)}
                >
                  <Clock className="h-4 w-4 text-text-secondary" />
                  <span className="font-medium text-text-primary">
                    {symbol}
                  </span>
                </button>
              ))}
            </div>
          )}

          {!isSearching && query && (!results || results.length === 0) && (
            <div className="px-4 py-8 text-center text-sm text-text-secondary">
              {t("search.noResults")} &quot;{query}&quot;
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
