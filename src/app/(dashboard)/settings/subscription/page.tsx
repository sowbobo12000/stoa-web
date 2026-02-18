"use client";

import { useState } from "react";
import { Crown, Check, X, Zap, Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SUBSCRIPTION_TIERS } from "@/lib/constants";

export default function SubscriptionPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [loadingTier, setLoadingTier] = useState<string | null>(null);

  async function handleSubscribe(tier: (typeof SUBSCRIPTION_TIERS)[number]) {
    if (tier.id === "free") return;

    const priceId = isAnnual
      ? (tier as { annualPriceId?: string }).annualPriceId
      : (tier as { monthlyPriceId?: string }).monthlyPriceId;

    if (!priceId) return;

    setLoadingTier(tier.id);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });

      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setLoadingTier(null);
    }
  }

  const tierMeta: Record<string, { icon: typeof Zap; accent: string; features: string[]; notIncluded?: string[] }> = {
    free: {
      icon: Zap,
      accent: "#8888A0",
      features: ["5 watchlist stocks", "Delayed quotes (15 min)", "Basic news feed", "Daily AI market digest"],
      notIncluded: ["Real-time quotes", "AI stock analysis", "Options chain data", "Portfolio tracking"],
    },
    plus: {
      icon: Sparkles,
      accent: "#6C5CE7",
      features: ["Unlimited watchlist", "Real-time quotes", "AI stock analysis", "Options chain data", "5 AI queries per day", "1 WebSocket connection"],
      notIncluded: ["Advanced alerts", "Portfolio analytics"],
    },
    pro: {
      icon: Crown,
      accent: "#FFB224",
      features: ["Everything in Plus", "Portfolio tracking & analytics", "Advanced alerts (volume, AI signals)", "50 AI queries per day", "Options unusual activity", "3 WebSocket connections", "Priority support"],
    },
  };

  return (
    <div className="p-4 lg:p-6 max-w-5xl mx-auto space-y-8">
      {/* Back Link + Title */}
      <div
        className="opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out forwards" }}
      >
        <Link
          href="/settings"
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-accent-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Settings
        </Link>
        <div className="text-center space-y-2">
          <h1 className="font-display font-bold text-3xl text-text-primary">
            Choose Your Plan
          </h1>
          <p className="text-text-secondary text-sm max-w-md mx-auto">
            Upgrade for real-time data, AI analysis, and advanced features
          </p>
        </div>
      </div>

      {/* Monthly/Annual Toggle */}
      <div
        className="flex items-center justify-center gap-4 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 100ms forwards" }}
      >
        <div className="flex items-center bg-surface border border-border rounded-xl p-1">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              !isAnnual
                ? "bg-primary/15 text-accent-foreground border border-primary/30"
                : "text-text-secondary hover:text-text-primary border border-transparent"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isAnnual
                ? "bg-primary/15 text-accent-foreground border border-primary/30"
                : "text-text-secondary hover:text-text-primary border border-transparent"
            }`}
          >
            Annual
          </button>
        </div>
        {isAnnual && (
          <span className="text-xs font-medium text-gain px-2.5 py-1 rounded-lg bg-gain/10 border border-gain/20 animate-fade-in">
            Save 20%
          </span>
        )}
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {SUBSCRIPTION_TIERS.map((tier, i) => {
          const isPro = "popular" in tier && tier.popular;
          const isPlus = tier.id === "plus";
          const isFree = tier.id === "free";
          const meta = tierMeta[tier.id];
          const TierIcon = meta?.icon || Zap;
          const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;

          return (
            <div
              key={tier.id}
              className={`relative rounded-2xl opacity-0 ${isPro ? "md:-mt-4 md:mb-4" : ""}`}
              style={{ animation: `fadeSlideUp 0.5s ease-out ${200 + i * 100}ms forwards` }}
            >
              {/* Pro Hero glow effect */}
              {isPro && (
                <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-[#6C5CE7] via-[#A29BFE] to-[#6C5CE7] opacity-30 blur-[1px]" />
              )}

              <div
                className={`relative glass-card rounded-2xl overflow-hidden ${
                  isPro
                    ? "!border-primary/40 shadow-[inset_0_1px_0_var(--glass-inset),0_0_40px_rgba(108,92,231,0.12)]"
                    : tier.id === "pro"
                      ? "!border-warning/20"
                      : ""
                }`}
              >
                {/* Most Popular Badge */}
                {isPro && (
                  <div className="flex items-center justify-center gap-1.5 py-2 bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white text-xs font-medium">
                    <Crown className="h-3.5 w-3.5" />
                    Most Popular
                  </div>
                )}

                <div className={`p-6 ${isPro ? "pt-5" : ""}`}>
                  {/* Tier Header */}
                  <div className="text-center mb-6">
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl mb-3 ${
                      isPro
                        ? "bg-primary/15 border border-primary/30"
                        : isFree
                          ? "bg-surface border border-border"
                          : "bg-warning/10 border border-warning/20"
                    }`}>
                      <TierIcon className={`h-5 w-5 ${
                        isPro ? "text-accent-foreground" : isFree ? "text-text-secondary" : "text-warning"
                      }`} />
                    </div>

                    <h3 className="font-display font-semibold text-xl text-text-primary">{tier.name}</h3>

                    <div className="mt-3">
                      <span className="font-mono text-4xl font-bold text-text-primary tracking-tight">
                        ${price}
                      </span>
                      {!isFree && (
                        <span className="text-text-secondary text-sm ml-1">
                          /{isAnnual ? "year" : "month"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {(meta?.features || tier.features).map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <div className={`flex h-5 w-5 items-center justify-center rounded-full shrink-0 mt-0.5 ${
                          isPro
                            ? "bg-primary/15"
                            : isFree
                              ? "bg-muted"
                              : "bg-warning/10"
                        }`}>
                          <Check className={`h-3 w-3 ${
                            isPro ? "text-accent-foreground" : isFree ? "text-gain" : "text-warning"
                          }`} />
                        </div>
                        <span className="text-sm text-text-secondary">{feature}</span>
                      </li>
                    ))}
                    {meta?.notIncluded?.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 opacity-40">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full shrink-0 mt-0.5 bg-surface">
                          <X className="h-3 w-3 text-text-tertiary" />
                        </div>
                        <span className="text-sm text-text-tertiary line-through">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  {isFree ? (
                    <button
                      disabled
                      className="w-full py-3 rounded-xl text-sm font-medium text-text-tertiary bg-surface border border-border cursor-not-allowed"
                    >
                      Current Plan
                    </button>
                  ) : isPro ? (
                    <button
                      onClick={() => handleSubscribe(tier)}
                      disabled={loadingTier === tier.id}
                      className="w-full py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] hover:shadow-[0_0_30px_rgba(108,92,231,0.35)] transition-all duration-300 disabled:opacity-50"
                    >
                      {loadingTier === tier.id ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </span>
                      ) : (
                        "Subscribe to Pro"
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSubscribe(tier)}
                      disabled={loadingTier === tier.id}
                      className="w-full py-3 rounded-xl text-sm font-medium text-text-primary bg-muted border border-border hover:border-warning/30 hover:bg-warning/[0.06] transition-all duration-300 disabled:opacity-50"
                    >
                      {loadingTier === tier.id ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </span>
                      ) : (
                        "Subscribe to Plus"
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
