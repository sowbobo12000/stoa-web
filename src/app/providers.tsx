"use client";

import { SessionProvider } from "next-auth/react";
import { I18nProvider } from "@/i18n";
import { ThemeInitializer } from "@/components/providers/theme-initializer";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider
      refetchInterval={0}
      refetchOnWindowFocus={false}
    >
      <I18nProvider>
        <ThemeInitializer />
        {children}
      </I18nProvider>
    </SessionProvider>
  );
}
