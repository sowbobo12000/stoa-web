import type { Metadata } from "next";
import { Syne, JetBrains_Mono } from "next/font/google";
import { ToastProvider } from "@/components/ui/toast";
import { Providers } from "./providers";
import { ThemeScript } from "./theme-script";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Stoa - AI Stock Analysis Platform",
  description:
    "Real-time AI-powered stock analysis, portfolio tracking, and market insights. Get intelligent analysis for smarter investment decisions.",
  keywords: [
    "stock analysis",
    "AI investing",
    "portfolio tracker",
    "market data",
    "options chain",
  ],
  openGraph: {
    title: "Stoa - AI Stock Analysis Platform",
    description: "AI-powered stock analysis for smarter investing",
    url: "https://app.stoa.ai",
    siteName: "Stoa",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased relative overflow-x-hidden">
        {/* Floating gradient orbs - atmospheric background decoration */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {/* Large primary orb - top right */}
          <div
            className="orb orb-primary"
            style={{
              width: "600px",
              height: "600px",
              top: "-10%",
              right: "-5%",
              animationDelay: "0s",
            }}
          />
          {/* Cyan orb - bottom left */}
          <div
            className="orb orb-gain"
            style={{
              width: "400px",
              height: "400px",
              bottom: "5%",
              left: "-5%",
              opacity: 0.08,
              animationDelay: "-7s",
            }}
          />
          {/* Small primary orb - center */}
          <div
            className="orb orb-primary"
            style={{
              width: "300px",
              height: "300px",
              top: "40%",
              left: "30%",
              opacity: 0.06,
              animationDelay: "-13s",
            }}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10">
          <Providers>
            <ToastProvider>{children}</ToastProvider>
          </Providers>
        </div>
      </body>
    </html>
  );
}
