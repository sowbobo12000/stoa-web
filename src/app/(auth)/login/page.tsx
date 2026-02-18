"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useTranslation } from "@/i18n";

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating market pill                                               */
/* ------------------------------------------------------------------ */
function FloatingPill({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: string;
}) {
  return (
    <div
      className={`absolute glass rounded-full px-4 py-2 text-sm font-mono tracking-tight select-none ${className ?? ""}`}
      style={{
        animation: `float-pill 6s ease-in-out infinite`,
        animationDelay: delay ?? "0s",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main login form                                                    */
/* ------------------------------------------------------------------ */
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (result?.error) {
        setError(t("auth.invalidCredentials"));
      } else if (result?.url) {
        router.push(result.url);
      }
    } catch {
      setError(t("auth.unexpectedError"));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    await signIn("google", { callbackUrl });
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col lg:flex-row overflow-hidden bg-[#05050A]">
      {/* ============================================================ */}
      {/*  LEFT BRAND PANEL  (55 % on desktop, condensed on mobile)    */}
      {/* ============================================================ */}
      <div className="relative flex w-full flex-col items-center justify-center px-8 py-12 lg:w-[55%] lg:py-0 overflow-hidden">
        {/* ---------- gradient mesh background ---------- */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Large purple orb */}
          <div
            className="absolute rounded-full"
            style={{
              width: 520,
              height: 520,
              top: "10%",
              left: "15%",
              background: "radial-gradient(circle, rgba(108,92,231,0.35), transparent 70%)",
              filter: "blur(80px)",
              animation: "float-pill 10s ease-in-out infinite",
            }}
          />
          {/* Indigo orb */}
          <div
            className="absolute rounded-full"
            style={{
              width: 380,
              height: 380,
              bottom: "15%",
              right: "10%",
              background: "radial-gradient(circle, rgba(162,155,254,0.3), transparent 70%)",
              filter: "blur(70px)",
              animation: "float-pill 13s ease-in-out infinite",
              animationDelay: "-4s",
            }}
          />
          {/* Blue orb */}
          <div
            className="absolute rounded-full"
            style={{
              width: 300,
              height: 300,
              top: "55%",
              left: "50%",
              background: "radial-gradient(circle, rgba(0,240,255,0.18), transparent 70%)",
              filter: "blur(60px)",
              animation: "float-pill 15s ease-in-out infinite",
              animationDelay: "-8s",
            }}
          />
        </div>

        {/* ---------- content ---------- */}
        <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left max-w-lg">
          {/* Logo */}
          <div
            className="auth-stagger mb-6 flex items-center gap-3"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] shadow-lg shadow-[#6C5CE7]/25">
              <span className="text-xl font-bold text-white font-display">S</span>
            </div>
            <span className="font-display text-5xl font-extrabold text-gradient-primary">
              Stoa
            </span>
          </div>

          {/* Tagline */}
          <p
            className="auth-stagger font-display text-xl text-white/60 mb-10 lg:mb-14"
            style={{ animationDelay: "0.25s" }}
          >
            {t("auth.taglineLogin")}
          </p>

          {/* Floating pills (visible on lg+, hidden on mobile to keep compact) */}
          <div className="hidden lg:block relative w-full h-48">
            <FloatingPill className="left-0 top-0" delay="0s">
              <span className="text-[#00F0FF]">AAPL</span>
              <span className="ml-2 text-[#00F0FF]">+2.34%</span>
            </FloatingPill>

            <FloatingPill className="left-[45%] top-6" delay="-2s">
              <span className="text-[#00F0FF]">NVDA</span>
              <span className="ml-2 text-[#00F0FF]">+5.67%</span>
            </FloatingPill>

            <FloatingPill className="left-[12%] top-24" delay="-4s">
              <span className="text-white/70">S&P 500</span>
              <span className="ml-2 text-white/90 font-semibold">5,892</span>
            </FloatingPill>

            <FloatingPill className="left-[52%] top-28" delay="-1s">
              <span className="text-[#00F0FF]">MSFT</span>
              <span className="ml-2 text-[#00F0FF]">+1.12%</span>
            </FloatingPill>
          </div>

          {/* Social proof */}
          <div
            className="auth-stagger hidden lg:flex items-center gap-3 mt-4"
            style={{ animationDelay: "0.5s" }}
          >
            {/* Overlapping avatars */}
            <div className="flex -space-x-2">
              {[
                "bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE]",
                "bg-gradient-to-br from-[#00F0FF] to-[#6C5CE7]",
                "bg-gradient-to-br from-[#FF3B7A] to-[#FFB224]",
                "bg-gradient-to-br from-[#A29BFE] to-[#00F0FF]",
                "bg-gradient-to-br from-[#FFB224] to-[#FF3B7A]",
              ].map((bg, i) => (
                <div
                  key={i}
                  className={`h-8 w-8 rounded-full border-2 border-[#05050A] ${bg}`}
                />
              ))}
            </div>
            <span className="text-sm text-white/40">
              {t("auth.trustedBy")} <span className="text-white/70 font-medium">{t("auth.investorCount")}</span> {t("auth.investors")}
            </span>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/*  RIGHT FORM PANEL  (45 % on desktop, full on mobile)         */}
      {/* ============================================================ */}
      <div className="relative flex w-full items-center justify-center px-6 py-10 lg:w-[45%] lg:py-0">
        {/* Subtle vertical divider on desktop */}
        <div className="pointer-events-none absolute left-0 top-[10%] hidden h-[80%] w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent lg:block" />

        <div className="w-full max-w-md space-y-8">
          {/* Heading */}
          <div>
            <h1
              className="auth-stagger font-display text-3xl font-bold text-white"
              style={{ animationDelay: "0.15s" }}
            >
              {t("auth.welcomeBack")}
            </h1>
            <p
              className="auth-stagger mt-2 text-white/40"
              style={{ animationDelay: "0.25s" }}
            >
              {t("auth.signInContinue")}
            </p>
          </div>

          {/* OAuth buttons */}
          <div
            className="auth-stagger space-y-3"
            style={{ animationDelay: "0.35s" }}
          >
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="group flex h-12 w-full items-center justify-center gap-3 rounded-xl glass transition-all duration-300 hover:border-white/[0.12] hover:shadow-[0_0_30px_rgba(108,92,231,0.1)] cursor-pointer"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                {t("auth.continueWithGoogle")}
              </span>
            </button>

            <button
              type="button"
              disabled
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl glass opacity-50 cursor-not-allowed"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <span className="text-sm font-medium text-white/50">
                {t("auth.continueWithApple")}
              </span>
            </button>
          </div>

          {/* Divider */}
          <div
            className="auth-stagger flex items-center gap-4"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
            <span className="glass rounded-full px-3 py-1 text-xs text-white/30">
              {t("common.or")}
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
          </div>

          {/* Credentials form */}
          <form
            onSubmit={handleSubmit}
            className="auth-stagger space-y-5"
            style={{ animationDelay: "0.45s" }}
          >
            {error && (
              <div className="rounded-xl border border-[#FF3B7A]/20 bg-[#FF3B7A]/[0.06] px-4 py-3 text-sm text-[#FF3B7A]">
                {error}
              </div>
            )}

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-white/50">
                {t("auth.emailLabel")}
              </label>
              <input
                id="email"
                type="email"
                placeholder={t("auth.emailPlaceholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex h-12 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:border-[#6C5CE7]/40 focus:shadow-[0_0_20px_rgba(108,92,231,0.15)] focus:bg-white/[0.05]"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-white/50">
                {t("auth.passwordLabel")}
              </label>
              <input
                id="password"
                type="password"
                placeholder={t("auth.passwordPlaceholder")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="flex h-12 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:border-[#6C5CE7]/40 focus:shadow-[0_0_20px_rgba(108,92,231,0.15)] focus:bg-white/[0.05]"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-sm font-semibold text-white shadow-lg shadow-[#6C5CE7]/25 transition-all duration-300 hover:shadow-[0_0_40px_rgba(108,92,231,0.35)] hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading && (
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              )}
              {t("common.signIn")}
            </button>
          </form>

          {/* Footer */}
          <p
            className="auth-stagger text-center text-sm text-white/30"
            style={{ animationDelay: "0.55s" }}
          >
            {t("auth.noAccount")}{" "}
            <Link
              href="/register"
              className="text-[#A29BFE] hover:text-white transition-colors"
            >
              {t("common.signUp")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
