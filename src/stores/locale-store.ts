import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Locale = "en" | "ko" | "zh" | "es" | "ja";

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      locale: "en",
      setLocale: (locale) => {
        if (typeof window !== "undefined") {
          document.documentElement.lang = locale;
        }
        set({ locale });
      },
    }),
    {
      name: "stoa-locale",
    }
  )
);
