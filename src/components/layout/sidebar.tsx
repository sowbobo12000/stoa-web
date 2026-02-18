"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  BarChart3,
  Newspaper,
  PieChart,
  Bell,
  MessageSquare,
  Calendar,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";
import { useTranslation } from "@/i18n";

const navItemDefs = [
  { labelKey: "nav.dashboard", href: "/dashboard", icon: LayoutDashboard },
  { labelKey: "nav.stocks", href: "/stocks", icon: TrendingUp },
  { labelKey: "nav.options", href: "/options", icon: BarChart3 },
  { labelKey: "nav.news", href: "/news", icon: Newspaper },
  { labelKey: "nav.portfolio", href: "/portfolio", icon: PieChart },
  { labelKey: "nav.alerts", href: "/alerts", icon: Bell },
  { labelKey: "nav.aiChat", href: "/chat", icon: MessageSquare },
  { labelKey: "nav.calendar", href: "/calendar", icon: Calendar },
];

const bottomItemDefs = [
  { labelKey: "nav.settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar, sidebarOpen, setSidebarOpen } =
    useUIStore();
  const { t } = useTranslation();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[var(--color-overlay-bg)] backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-16 z-40 flex h-[calc(100vh-4rem)] flex-col transition-all duration-300 ease-in-out",
          "bg-background/40 backdrop-blur-2xl",
          sidebarCollapsed ? "w-16" : "w-64",
          "lg:translate-x-0",
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0",
        )}
        style={{ boxShadow: "var(--sidebar-shadow)" }}
      >
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <div className="space-y-0.5">
            {navItemDefs.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "text-text-primary"
                      : "text-text-secondary hover:text-text-primary",
                  )}
                >
                  {/* Active indicator - glowing pill background */}
                  {isActive && (
                    <div
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(108,92,231,0.2), rgba(162,155,254,0.1))",
                        boxShadow:
                          "0 0 20px rgba(108,92,231,0.1), inset 0 1px 1px var(--glass-inset)",
                        border: "1px solid rgba(108,92,231,0.15)",
                      }}
                    />
                  )}

                  {/* Hover highlight */}
                  {!isActive && (
                    <div className="absolute inset-0 rounded-xl bg-transparent group-hover:bg-surface transition-colors duration-200" />
                  )}

                  <Icon
                    className={cn(
                      "relative z-10 h-[20px] w-[20px] shrink-0 transition-colors duration-200",
                      isActive
                        ? "text-primary-light"
                        : "text-text-secondary group-hover:text-text-primary",
                    )}
                  />
                  {!sidebarCollapsed && (
                    <span className="relative z-10">{t(item.labelKey)}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="px-2 pb-4">
          {/* Gradient divider line */}
          <div
            className="mb-4 h-px"
            style={{
              background:
                "linear-gradient(90deg, rgba(108,92,231,0.2), transparent)",
            }}
          />

          {bottomItemDefs.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary",
                )}
              >
                {isActive && (
                  <div
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(108,92,231,0.2), rgba(162,155,254,0.1))",
                      boxShadow:
                        "0 0 20px rgba(108,92,231,0.1), inset 0 1px 1px var(--glass-inset)",
                      border: "1px solid rgba(108,92,231,0.15)",
                    }}
                  />
                )}
                {!isActive && (
                  <div className="absolute inset-0 rounded-xl bg-transparent group-hover:bg-surface transition-colors duration-200" />
                )}
                <Icon
                  className={cn(
                    "relative z-10 h-[20px] w-[20px] shrink-0 transition-colors duration-200",
                    isActive
                      ? "text-primary-light"
                      : "text-text-secondary group-hover:text-text-primary",
                  )}
                />
                {!sidebarCollapsed && (
                  <span className="relative z-10">{t(item.labelKey)}</span>
                )}
              </Link>
            );
          })}

          {/* Collapse toggle - glass circle */}
          <button
            onClick={toggleSidebar}
            className="mt-3 hidden lg:flex w-full items-center justify-center rounded-xl py-2 text-text-tertiary hover:text-text-secondary transition-all duration-200 hover:bg-surface"
            style={{
              border: "1px solid var(--glass-border)",
            }}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
