"use client";

import { createContext, useContext, useMemo } from "react";
import { useLocaleStore, type Locale } from "@/stores/locale-store";

import en from "./locales/en.json";
import ko from "./locales/ko.json";
import zh from "./locales/zh.json";
import es from "./locales/es.json";
import ja from "./locales/ja.json";

type Translations = Record<string, unknown>;

const localeMap: Record<Locale, Translations> = { en, ko, zh, es, ja };

function get(obj: unknown, path: string): string {
  const keys = path.split(".");
  let cur: unknown = obj;
  for (const k of keys) {
    if (cur == null || typeof cur !== "object") return path;
    cur = (cur as Record<string, unknown>)[k];
  }
  return typeof cur === "string" ? cur : path;
}

interface I18nContextValue {
  t: (key: string, params?: Record<string, string | number>) => string;
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { locale, setLocale } = useLocaleStore();

  const value = useMemo<I18nContextValue>(() => {
    const translations = localeMap[locale] ?? en;

    function t(key: string, params?: Record<string, string | number>): string {
      let result = get(translations, key);
      // Fallback to English
      if (result === key) {
        result = get(en, key);
      }
      if (params) {
        for (const [k, v] of Object.entries(params)) {
          result = result.replace(`{${k}}`, String(v));
        }
      }
      return result;
    }

    return { t, locale, setLocale };
  }, [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useTranslation must be used within I18nProvider");
  return ctx;
}
