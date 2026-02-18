"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  Newspaper,
  PieChart,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/i18n";

const mobileNavDefs = [
  { labelKey: "nav.home", href: "/dashboard", icon: LayoutDashboard },
  { labelKey: "nav.stocks", href: "/stocks", icon: TrendingUp },
  { labelKey: "nav.options", href: "/options", icon: BarChart3 },
  { labelKey: "nav.news", href: "/news", icon: Newspaper },
  { labelKey: "nav.portfolio", href: "/portfolio", icon: PieChart },
];

export function MobileNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 lg:hidden",
        "bg-surface backdrop-blur-2xl",
        "border-t border-border",
        "shadow-[inset_0_1px_0_var(--glass-inset)]"
      )}
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <div className="flex items-center justify-around py-2 px-1">
        {mobileNavDefs.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-all duration-200",
                isActive ? "text-primary" : "text-text-tertiary"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5 transition-all",
                  isActive && "drop-shadow-[0_0_8px_rgba(108,92,231,0.5)]"
                )}
              />
              <span className="text-[10px] font-medium">{t(item.labelKey)}</span>

              {/* Active glow dot */}
              {isActive && (
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary shadow-[0_0_6px_rgba(108,92,231,0.6)]" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
