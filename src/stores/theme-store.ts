import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark" | "system";

interface ThemeState {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark",
      resolvedTheme: "dark",
      setTheme: (theme) => {
        let resolved: "light" | "dark" = "dark";

        if (typeof window !== "undefined") {
          resolved =
            theme === "system"
              ? window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light"
              : theme;

          document.documentElement.classList.toggle(
            "dark",
            resolved === "dark"
          );
          document.documentElement.style.colorScheme = resolved;
        }

        set({ theme, resolvedTheme: resolved });
      },
    }),
    {
      name: "stoa-theme",
    }
  )
);
