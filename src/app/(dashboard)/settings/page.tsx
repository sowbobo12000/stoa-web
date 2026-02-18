"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Settings,
  User,
  Bell,
  Palette,
  CreditCard,
  Shield,
  Camera,
  Monitor,
  Moon,
  Sun,
  ChevronRight,
  AlertTriangle,
  Globe,
} from "lucide-react";
import { useThemeStore } from "@/stores/theme-store";
import { useLocaleStore, type Locale } from "@/stores/locale-store";
import { useTranslation } from "@/i18n";

const LANGUAGES: { value: Locale; label: string; flag: string }[] = [
  { value: "en", label: "English", flag: "\u{1F1FA}\u{1F1F8}" },
  { value: "ko", label: "\uD55C\uAD6D\uC5B4", flag: "\u{1F1F0}\u{1F1F7}" },
  { value: "zh", label: "\u4E2D\u6587", flag: "\u{1F1E8}\u{1F1F3}" },
  { value: "es", label: "Espa\u00F1ol", flag: "\u{1F1EA}\u{1F1F8}" },
  { value: "ja", label: "\u65E5\u672C\u8A9E", flag: "\u{1F1EF}\u{1F1F5}" },
];

export default function SettingsPage() {
  const [name, setName] = useState("Alex Kim");
  const [email, setEmail] = useState("alex@example.com");
  const { theme, setTheme } = useThemeStore();
  const { locale, setLocale } = useLocaleStore();
  const { t } = useTranslation();
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);
  const [priceAlerts, setPriceAlerts] = useState(true);
  const [aiInsights, setAiInsights] = useState(false);

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-3xl">
      {/* Page Title */}
      <div
        className="flex items-center gap-3 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out forwards" }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
          <Settings className="h-5 w-5 text-accent-foreground" />
        </div>
        <h1 className="font-display font-bold text-2xl text-text-primary">{t("settings.title")}</h1>
      </div>

      {/* Profile Section */}
      <div
        className="glass-card rounded-2xl p-6 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 100ms forwards" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <User className="h-4 w-4 text-accent-foreground" />
          <h2 className="font-display font-semibold text-lg text-text-primary">{t("settings.profile")}</h2>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          {/* Avatar Upload Area */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative group">
              <div className="h-20 w-20 rounded-full bg-surface border-2 border-dashed border-border flex items-center justify-center cursor-pointer group-hover:border-primary/40 transition-colors">
                <span className="font-display font-bold text-2xl text-accent-foreground">AK</span>
              </div>
              <div className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-primary flex items-center justify-center border-2 border-background cursor-pointer">
                <Camera className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
            </div>
            <span className="text-xs text-text-tertiary">{t("settings.uploadPhoto")}</span>
          </div>

          {/* Form Fields */}
          <div className="flex-1 space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-1.5">{t("settings.name")}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-text-primary text-sm focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-text-tertiary"
              />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1.5">{t("settings.email")}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-text-primary text-sm focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-text-tertiary"
              />
            </div>
            <button className="px-5 py-2 rounded-xl text-sm font-medium text-primary-foreground bg-gradient-to-r from-primary to-primary-light hover:shadow-[0_0_20px_rgba(108,92,231,0.3)] transition-all duration-300">
              {t("common.save")}
            </button>
          </div>
        </div>
      </div>

      {/* Appearance Section */}
      <div
        className="glass-card rounded-2xl p-6 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 200ms forwards" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <Palette className="h-4 w-4 text-accent-foreground" />
          <h2 className="font-display font-semibold text-lg text-text-primary">{t("settings.appearance")}</h2>
        </div>

        <div className="space-y-6">
          {/* Theme Toggle */}
          <div>
            <label className="block text-sm text-text-secondary mb-3">{t("settings.theme")}</label>
            <div className="flex items-center bg-surface border border-border rounded-xl p-1 w-fit">
              {([
                { value: "dark" as const, icon: Moon, label: t("settings.themeDark") },
                { value: "light" as const, icon: Sun, label: t("settings.themeLight") },
                { value: "system" as const, icon: Monitor, label: t("settings.themeSystem") },
              ]).map(({ value, icon: Icon, label }) => (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    theme === value
                      ? "bg-primary/15 text-accent-foreground border border-primary/30"
                      : "text-text-secondary hover:text-text-primary border border-transparent"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Language Selector */}
          <div>
            <label className="block text-sm text-text-secondary mb-3">{t("settings.language")}</label>
            <div className="flex flex-wrap items-center gap-2">
              {LANGUAGES.map(({ value, label, flag }) => (
                <button
                  key={value}
                  onClick={() => setLocale(value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    locale === value
                      ? "bg-primary/15 text-accent-foreground border border-primary/30"
                      : "bg-surface text-text-secondary hover:text-text-primary border border-border"
                  }`}
                >
                  <span>{flag}</span>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div
        className="glass-card rounded-2xl p-6 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 300ms forwards" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <Bell className="h-4 w-4 text-accent-foreground" />
          <h2 className="font-display font-semibold text-lg text-text-primary">{t("settings.notifications")}</h2>
        </div>

        <div className="space-y-1">
          {[
            { label: t("settings.pushNotifications"), description: t("settings.pushNotificationsDesc"), value: pushNotifications, setter: setPushNotifications },
            { label: t("settings.emailAlerts"), description: t("settings.emailAlertsDesc"), value: emailAlerts, setter: setEmailAlerts },
            { label: t("settings.dailyDigest"), description: t("settings.dailyDigestDesc"), value: emailDigest, setter: setEmailDigest },
            { label: t("settings.priceAlerts"), description: t("settings.priceAlertsDesc"), value: priceAlerts, setter: setPriceAlerts },
            { label: t("settings.aiInsights"), description: t("settings.aiInsightsDesc"), value: aiInsights, setter: setAiInsights },
          ].map(({ label, description, value, setter }) => (
            <div
              key={label}
              className="flex items-center justify-between py-3 px-4 -mx-4 rounded-xl hover:bg-surface transition-colors"
            >
              <div>
                <p className="text-sm text-text-primary font-medium">{label}</p>
                <p className="text-xs text-text-tertiary mt-0.5">{description}</p>
              </div>
              <button
                onClick={() => setter(!value)}
                className={`relative w-10 h-5 rounded-full transition-all duration-300 shrink-0 ${
                  value
                    ? "bg-primary shadow-[0_0_10px_rgba(108,92,231,0.3)]"
                    : "bg-surface-elevated"
                }`}
              >
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-primary-foreground transition-all duration-300 ${
                  value ? "left-5.5" : "left-0.5"
                }`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Account / Subscription */}
      <div
        className="glass-card rounded-2xl p-6 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 400ms forwards" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <CreditCard className="h-4 w-4 text-accent-foreground" />
          <h2 className="font-display font-semibold text-lg text-text-primary">{t("settings.subscription")}</h2>
        </div>

        <Link href="/settings/subscription">
          <div className="flex items-center justify-between py-3 px-4 -mx-4 rounded-xl hover:bg-surface transition-colors cursor-pointer group">
            <div>
              <p className="text-sm text-text-primary font-medium">{t("settings.freePlan")}</p>
              <p className="text-xs text-text-tertiary mt-0.5">{t("settings.freePlanDesc")}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-accent-foreground px-3 py-1 rounded-lg bg-primary/10 border border-primary/20">
                {t("common.upgrade")}
              </span>
              <ChevronRight className="h-4 w-4 text-text-tertiary group-hover:text-accent-foreground transition-colors" />
            </div>
          </div>
        </Link>
      </div>

      {/* Danger Zone - Account */}
      <div
        className="glass-card !border-destructive/10 rounded-2xl p-6 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 500ms forwards" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <Shield className="h-4 w-4 text-destructive" />
          <h2 className="font-display font-semibold text-lg text-text-primary">{t("settings.account")}</h2>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 px-4 -mx-4 rounded-xl hover:bg-surface transition-colors">
            <div>
              <p className="text-sm text-text-primary font-medium">{t("settings.exportData")}</p>
              <p className="text-xs text-text-tertiary mt-0.5">{t("settings.exportDataDesc")}</p>
            </div>
            <button className="text-xs font-medium text-text-secondary px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-border hover:text-text-primary transition-all">
              {t("common.export")}
            </button>
          </div>

          <div className="border-t border-destructive/10 pt-3">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-destructive/[0.04] border border-destructive/10">
              <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-text-primary font-medium">{t("settings.deleteAccount")}</p>
                <p className="text-xs text-text-secondary mt-0.5">
                  {t("settings.deleteAccountDesc")}
                </p>
                <button className="mt-3 text-xs font-medium text-destructive px-3 py-1.5 rounded-lg bg-destructive/10 border border-destructive/20 hover:bg-destructive/20 transition-all">
                  {t("settings.deleteAccount")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
