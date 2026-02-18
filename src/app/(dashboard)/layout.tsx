"use client";

import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SearchCommand } from "@/components/layout/search-command";
import { AuthProvider } from "@/components/providers/auth-provider";
import { useUIStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sidebarCollapsed } = useUIStore();

  return (
    <AuthProvider>
    <div className="min-h-screen bg-background relative">
      {/* Dashboard-specific floating orbs (behind everything) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="orb orb-primary"
          style={{
            width: "500px",
            height: "500px",
            top: "-5%",
            right: "10%",
            opacity: 0.08,
            animationDelay: "-3s",
          }}
        />
        <div
          className="orb orb-gain"
          style={{
            width: "350px",
            height: "350px",
            bottom: "10%",
            left: "5%",
            opacity: 0.04,
            animationDelay: "-10s",
          }}
        />
        <div
          className="orb orb-primary"
          style={{
            width: "250px",
            height: "250px",
            top: "50%",
            right: "30%",
            opacity: 0.03,
            animationDelay: "-17s",
          }}
        />
      </div>

      {/* UI layer */}
      <div className="relative z-10">
        <Header />
        <Sidebar />
        <SearchCommand />

        <main
          className={cn(
            "min-h-[calc(100vh-4rem)] transition-all duration-300 ease-in-out pb-20 lg:pb-0",
            sidebarCollapsed ? "lg:ml-16" : "lg:ml-64",
          )}
        >
          {children}
        </main>

        <MobileNav />
      </div>
    </div>
    </AuthProvider>
  );
}
