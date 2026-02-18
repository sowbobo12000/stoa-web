"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, Menu, LogIn, LogOut, User, Settings } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/stores/ui-store";
import { useTranslation } from "@/i18n";
import { useState, useRef, useEffect } from "react";

export function Header() {
  const { toggleSidebar, openCommandPalette } = useUIStore();
  const { data: session, status } = useSession();
  const { t } = useTranslation();
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    }
    if (showMenu) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [showMenu]);

  const isLoggedIn = status === "authenticated" && session;
  const initials = session?.user?.name
    ? session.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : session?.user?.email?.[0]?.toUpperCase() || "U";

  return (
    <header
      className="sticky top-0 z-40 flex h-16 items-center justify-between bg-background/60 backdrop-blur-2xl px-4 lg:px-6 transition-all duration-300"
      style={{ boxShadow: "var(--header-shadow)" }}
    >
      <div className="flex items-center gap-4">
        {/* Mobile menu toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden text-text-secondary hover:text-text-primary transition-colors"
          onClick={toggleSidebar}
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-light transition-shadow duration-300 group-hover:shadow-[0_0_20px_rgba(108,92,231,0.3)]">
            <span className="text-sm font-bold text-white font-display">
              S
            </span>
          </div>
          <span className="text-xl font-bold text-gradient-primary font-display hidden sm:block">
            Stoa
          </span>
        </Link>
      </div>

      {/* Search bar - glass pill */}
      <button
        onClick={openCommandPalette}
        className="hidden md:flex items-center gap-2.5 rounded-full glass px-4 py-2 text-sm text-text-secondary hover:text-text-primary max-w-md w-full mx-8 transition-all duration-300 hover:border-primary/20 hover:shadow-[0_0_20px_rgba(108,92,231,0.08)] focus:outline-none focus:border-primary/30 focus:shadow-[0_0_30px_rgba(108,92,231,0.12)]"
      >
        <Search className="h-4 w-4 text-text-tertiary" />
        <span className="flex-1 text-left">
          {t("search.placeholder")}
        </span>
        <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded-md bg-muted border border-border px-1.5 font-mono text-[10px] font-medium text-text-tertiary sm:flex">
          <span className="text-xs">&#8984;</span>K
        </kbd>
      </button>

      {/* Right actions */}
      <div className="flex items-center gap-1.5">
        {/* Mobile search */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-text-secondary hover:text-text-primary transition-colors"
          onClick={openCommandPalette}
        >
          <Search className="h-5 w-5" />
        </Button>

        {isLoggedIn ? (
          <>
            {/* Notification bell with animated pulse dot */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-text-secondary hover:text-text-primary transition-colors"
            >
              <Bell className="h-5 w-5" />
              <span
                className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-loss animate-pulse-dot"
                style={{
                  boxShadow: "0 0 6px rgba(255, 59, 122, 0.4)",
                }}
              />
            </Button>

            {/* User avatar with dropdown */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setShowMenu((v) => !v)}
                className="relative flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-primary-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(108,92,231,0.2)]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(108,92,231,0.15), rgba(162,155,254,0.1))",
                  border: "1.5px solid rgba(108,92,231,0.3)",
                }}
              >
                <span className="font-display">{initials}</span>
              </button>

              {showMenu && (
                <div className="absolute right-0 top-12 w-56 rounded-xl border border-border bg-[var(--color-dropdown-bg)] backdrop-blur-xl shadow-2xl py-1.5 z-50">
                  <div className="px-4 py-2.5 border-b border-border">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {session.user?.name || "User"}
                    </p>
                    <p className="text-xs text-text-tertiary truncate">
                      {session.user?.email}
                    </p>
                    <span className="inline-block mt-1 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground bg-primary/15 px-2 py-0.5 rounded-md">
                      {(session as any).tier || "free"} tier
                    </span>
                  </div>
                  <button
                    onClick={() => { setShowMenu(false); router.push("/settings"); }}
                    className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-surface transition-colors"
                  >
                    <Settings className="h-4 w-4" />
                    {t("nav.settings")}
                  </button>
                  <button
                    onClick={() => { setShowMenu(false); signOut({ callbackUrl: "/login" }); }}
                    className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-destructive/70 hover:text-destructive hover:bg-destructive/5 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    {t("common.signOut")}
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Not logged in - show login button */
          <Link
            href="/login"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-primary-foreground bg-gradient-to-r from-primary to-primary-light hover:shadow-[0_0_20px_rgba(108,92,231,0.3)] transition-all duration-300"
          >
            <LogIn className="h-4 w-4" />
            <span className="hidden sm:inline">{t("common.signIn")}</span>
          </Link>
        )}
      </div>
    </header>
  );
}
