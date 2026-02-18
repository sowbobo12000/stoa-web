"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  TrendingUp,
  BarChart3,
  Newspaper,
  Bell,
  PieChart,
  MessageSquare,
  Zap,
  Shield,
  Check,
  Sparkles,
  Play,
  Star,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Lock,
  Eye,
  LineChart,
  Target,
  Users,
  Globe,
} from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "motion/react";
import { useSession } from "next-auth/react";
import { AnimatedBackground } from "@/components/landing/animated-background";

// ============================================================================
// Hooks
// ============================================================================

function useCountUp(end: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!startOnView || !isInView || hasStarted.current) return;
    hasStarted.current = true;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, end, duration, startOnView]);

  return { count, ref };
}

// ============================================================================
// Data
// ============================================================================

const liveStocks = [
  { sym: "AAPL", name: "Apple", price: 224.87, chg: +1.54, mcap: "3.45T" },
  { sym: "NVDA", name: "NVIDIA", price: 742.15, chg: +1.69, mcap: "1.83T" },
  { sym: "MSFT", name: "Microsoft", price: 412.56, chg: -0.30, mcap: "3.07T" },
  { sym: "GOOGL", name: "Alphabet", price: 165.23, chg: +1.32, mcap: "2.04T" },
  { sym: "AMZN", name: "Amazon", price: 178.25, chg: +2.31, mcap: "1.85T" },
  { sym: "META", name: "Meta", price: 512.78, chg: +1.77, mcap: "1.31T" },
  { sym: "TSLA", name: "Tesla", price: 248.92, chg: -2.23, mcap: "792B" },
];

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    desc: "Hedge fund-grade sentiment scoring, earnings transcript analysis, and real-time market impact predictions powered by advanced LLMs.",
    color: "#6C5CE7",
    tag: "Core",
  },
  {
    icon: LineChart,
    title: "Real-Time Streaming",
    desc: "Sub-50ms live quotes via WebSocket, advanced charting with 50+ technical indicators, and institutional-grade order flow.",
    color: "#00F0FF",
    tag: "Data",
  },
  {
    icon: BarChart3,
    title: "Options Intelligence",
    desc: "Full chain with Greeks, IV surface, unusual activity detection, and AI-optimized strategy suggestions for any market condition.",
    color: "#FFB224",
    tag: "Options",
  },
  {
    icon: Newspaper,
    title: "Smart News & Sentiment",
    desc: "AI-curated news with real-time NLP sentiment scoring. Know the market impact of breaking news before the crowd reacts.",
    color: "#A29BFE",
    tag: "News",
  },
  {
    icon: PieChart,
    title: "Portfolio Analytics",
    desc: "Track holdings with real-time P&L, Sharpe/Sortino ratios, drawdown analysis, and AI-powered rebalancing suggestions.",
    color: "#00F0FF",
    tag: "Portfolio",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    desc: "AI-driven price, volume, and options flow alerts with push notifications. Get notified before big moves, not after.",
    color: "#FF3B7A",
    tag: "Alerts",
  },
  {
    icon: MessageSquare,
    title: "AI Chat Analyst",
    desc: "Ask anything about any stock. Get instant analysis with citations, charts, and actionable insights from your personal AI analyst.",
    color: "#6C5CE7",
    tag: "AI Chat",
  },
  {
    icon: Target,
    title: "Earnings Intelligence",
    desc: "Pre-earnings positioning alerts, transcript AI summaries within minutes, post-earnings drift predictions, and revision tracking.",
    color: "#FFB224",
    tag: "Earnings",
  },
];

const plans = [
  {
    name: "Starter",
    price: 0,
    annual: 0,
    desc: "Perfect for getting started",
    features: [
      "Delayed quotes (15 min)",
      "5 watchlist stocks",
      "Basic charting",
      "Daily AI market summary",
      "Community support",
    ],
    cta: "Get Started Free",
    popular: false,
    icon: Eye,
  },
  {
    name: "Pro",
    price: 29,
    annual: 24,
    desc: "For active traders & investors",
    features: [
      "Real-time streaming quotes",
      "Unlimited watchlist",
      "50+ technical indicators",
      "Full options chain + Greeks",
      "100 AI queries per day",
      "50 smart alerts",
      "Portfolio tracking & analytics",
      "Priority email support",
    ],
    cta: "Start 14-Day Free Trial",
    popular: true,
    icon: Zap,
  },
  {
    name: "Institutional",
    price: 99,
    annual: 79,
    desc: "Hedge fund-grade tools",
    features: [
      "Everything in Pro",
      "Unlimited AI analysis",
      "Unusual options activity feed",
      "Earnings transcript AI",
      "Market impact scoring",
      "Full REST API access",
      "Custom alert conditions",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    popular: false,
    icon: Shield,
  },
];

const testimonials = [
  {
    name: "Alex Chen",
    role: "Day Trader",
    avatar: "AC",
    text: "Stoa's AI caught a massive options flow in NVDA 20 minutes before the breakout. That single alert paid for my annual subscription 100x over.",
    rating: 5,
  },
  {
    name: "Sarah Kim",
    role: "Portfolio Manager",
    avatar: "SK",
    text: "I replaced three separate tools with Stoa. The AI analysis is genuinely institutional-quality, and the portfolio analytics are best-in-class.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Swing Trader",
    avatar: "MJ",
    text: "The earnings transcript AI saved me hours of research. It extracts the key insights and sentiment shifts that actually move stocks.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "How does the 14-day free trial work?",
    a: "Sign up for Pro with no credit card required. You get full access to all Pro features for 14 days. We'll notify you before the trial ends — cancel anytime with one click.",
  },
  {
    q: "What data sources does Stoa use?",
    a: "We aggregate data from Polygon.io, major exchanges, SEC filings, and 50+ news sources. Quotes are real-time for Pro/Institutional and 15-min delayed for Starter.",
  },
  {
    q: "How accurate is the AI analysis?",
    a: "Our AI models are trained on 10+ years of market data and achieve 78% directional accuracy on 5-day price predictions. All analysis includes confidence scores and should be used alongside your own research.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, you can cancel anytime from your account settings. You'll keep access until the end of your billing period. No cancellation fees or hidden charges.",
  },
  {
    q: "Is my financial data secure?",
    a: "Absolutely. We use AES-256 encryption, SOC 2 compliance, and never share or sell your data. We don't have access to your brokerage accounts — Stoa is analysis-only.",
  },
];

// ============================================================================
// Sub-components
// ============================================================================

function AnimatedSparkline({ positive, w = 120, h = 40 }: { positive: boolean; w?: number; h?: number }) {
  const pts = positive
    ? [18, 15, 22, 17, 25, 20, 28, 24, 32, 30, 35, 33, 38]
    : [38, 35, 30, 33, 27, 30, 24, 28, 20, 23, 17, 19, 14];
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const range = max - min || 1;
  const d = pts
    .map((v, i) => {
      const x = (i / (pts.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 6) - 3;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const color = positive ? "#00F0FF" : "#FF3B7A";
  const areaD = `${d} L${w},${h} L0,${h} Z`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <defs>
        <linearGradient id={`sg_${positive}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#sg_${positive})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FadeInSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/[0.04]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-[15px] font-medium text-white group-hover:text-white/90 pr-8">{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="h-4 w-4 text-white/30 shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-white/40 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// Main Page
// ============================================================================

export default function LandingPage() {
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated" && session;
  const [billingAnnual, setBillingAnnual] = useState(true);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Animated ticker
  const [tickerOffset, setTickerOffset] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTickerOffset((p) => p - 1), 30);
    return () => clearInterval(id);
  }, []);

  // Animated stats
  const tradersCount = useCountUp(10847, 2200);
  const dataCount = useCountUp(500, 1800);
  const uptimeCount = useCountUp(99, 1500);

  return (
    <div className="min-h-screen bg-[#05050A] text-white overflow-x-hidden">
      {/* Animated background layers */}
      <AnimatedBackground />

      {/* ================================================================== */}
      {/* NAV                                                                 */}
      {/* ================================================================== */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#05050A]/60 backdrop-blur-2xl border-b border-white/[0.03]"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] shadow-[0_0_20px_rgba(108,92,231,0.4)] group-hover:shadow-[0_0_30px_rgba(108,92,231,0.5)] transition-shadow duration-300">
              <span className="text-sm font-bold text-white font-display">S</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#A29BFE] to-[#6C5CE7] bg-clip-text text-transparent font-display">
              Stoa
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-[13px]">
            <a href="#features" className="text-white/40 hover:text-white transition-colors duration-200">Features</a>
            <a href="#pricing" className="text-white/40 hover:text-white transition-colors duration-200">Pricing</a>
            <a href="#testimonials" className="text-white/40 hover:text-white transition-colors duration-200">Reviews</a>
            <a href="#faq" className="text-white/40 hover:text-white transition-colors duration-200">FAQ</a>
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white font-semibold text-[13px] hover:shadow-[0_0_30px_rgba(108,92,231,0.4)] transition-all duration-300 hover:scale-[1.02]"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="text-white/40 hover:text-white transition-colors duration-200">Log In</Link>
                <Link
                  href="/register"
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white font-semibold text-[13px] hover:shadow-[0_0_30px_rgba(108,92,231,0.4)] transition-all duration-300 hover:scale-[1.02]"
                >
                  Start Free Trial
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center gap-3">
            {isLoggedIn ? (
              <Link href="/dashboard" className="px-4 py-2 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white font-semibold text-sm">
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="text-sm text-white/40">Log In</Link>
                <Link href="/register" className="px-4 py-2 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white font-semibold text-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </motion.nav>

      {/* ================================================================== */}
      {/* HERO                                                                */}
      {/* ================================================================== */}
      <section ref={heroRef} className="relative z-10 pt-28 pb-4 px-6 min-h-[100vh] flex flex-col">

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative max-w-5xl mx-auto text-center flex-1 flex flex-col justify-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.06] backdrop-blur-xl">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 rounded-full bg-[#00F0FF] animate-ping opacity-50" />
                <span className="relative rounded-full h-2.5 w-2.5 bg-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.5)]" />
              </span>
              <span className="text-xs font-medium text-white/50">Markets are open</span>
              <span className="text-[10px] font-mono text-[#00F0FF]">LIVE</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.5rem,6vw,5rem)] font-display font-extrabold leading-[1.08] tracking-tight mb-6"
          >
            Your AI-Powered
            <br />
            <span className="relative">
              <span className="bg-gradient-to-r from-[#6C5CE7] via-[#A29BFE] to-[#00F0FF] bg-clip-text text-transparent">
                Market Intelligence
              </span>
              {/* Underline glow */}
              <span className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6C5CE7] via-[#A29BFE] to-[#00F0FF] rounded-full opacity-60 blur-[2px]" />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl text-white/35 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Stoa combines real-time market data with institutional-grade AI
            to give you an unfair advantage. Analyze stocks, scan options flow,
            and get ahead of every move.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4"
          >
            <Link
              href="/register"
              className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white font-bold text-base hover:shadow-[0_0_50px_rgba(108,92,231,0.5)] transition-all duration-300 hover:scale-[1.03] flex items-center gap-2.5 overflow-hidden"
            >
              {/* Shimmer effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative">Start Free — No Card Required</span>
              <ArrowRight className="relative h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard"
              className="group px-8 py-4 rounded-full bg-white/[0.03] border border-white/[0.06] text-white/60 font-medium text-base hover:bg-white/[0.05] hover:text-white hover:border-white/[0.1] transition-all duration-300 flex items-center gap-2.5"
            >
              <Play className="h-4 w-4" />
              <span>View Live Demo</span>
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-[11px] text-white/20 mb-12"
          >
            14-day free trial &middot; No credit card &middot; Cancel anytime
          </motion.p>

          {/* ── Dashboard Preview ── */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-5xl"
          >
            {/* Outer glow */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-[#6C5CE7]/15 via-[#6C5CE7]/5 to-transparent blur-xl pointer-events-none" />

            <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0a0a12] shadow-[0_32px_128px_rgba(108,92,231,0.12)]">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-5 py-3.5 bg-white/[0.02] border-b border-white/[0.04]">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF3B7A]/70" />
                  <div className="w-3 h-3 rounded-full bg-[#FFB224]/70" />
                  <div className="w-3 h-3 rounded-full bg-[#00F0FF]/70" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.04]">
                    <Lock className="h-3 w-3 text-[#00F0FF]/60" />
                    <span className="text-[11px] font-mono text-white/30">app.stoa.ai/dashboard</span>
                  </div>
                </div>
              </div>

              {/* Dashboard content */}
              <div className="p-5 space-y-4">
                {/* Market indices ticker */}
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { name: "S&P 500", val: "5,892.34", chg: "+1.21%", pos: true },
                    { name: "NASDAQ", val: "18,945.67", chg: "+1.54%", pos: true },
                    { name: "DOW 30", val: "42,567.89", chg: "+0.87%", pos: true },
                    { name: "VIX", val: "15.23", chg: "-8.45%", pos: false },
                  ].map((idx, i) => (
                    <motion.div
                      key={idx.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.0 + i * 0.1 }}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.05] p-3 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-16 h-16 rounded-full blur-2xl opacity-15 pointer-events-none" style={{ background: idx.pos ? "#00F0FF" : "#FF3B7A" }} />
                      <p className="text-[9px] uppercase tracking-widest text-white/25 mb-1 font-medium">{idx.name}</p>
                      <p className="font-mono text-[15px] font-bold text-white">{idx.val}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {idx.pos ? <ArrowUpRight className="h-3 w-3 text-[#00F0FF]" /> : <ArrowDownRight className="h-3 w-3 text-[#FF3B7A]" />}
                        <span className={`font-mono text-[11px] font-semibold ${idx.pos ? "text-[#00F0FF]" : "text-[#FF3B7A]"}`}>{idx.chg}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Main dashboard grid */}
                <div className="grid grid-cols-5 gap-3">
                  {/* Watchlist */}
                  <div className="col-span-3 rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-md bg-[#6C5CE7]/20 flex items-center justify-center">
                        <TrendingUp className="h-3.5 w-3.5 text-[#A29BFE]" />
                      </div>
                      <span className="text-[11px] font-semibold text-white/50 uppercase tracking-wider">Watchlist</span>
                      <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.03] text-white/25">{liveStocks.length} stocks</span>
                    </div>
                    <div className="space-y-0.5">
                      {liveStocks.slice(0, 5).map((s, i) => (
                        <motion.div
                          key={s.sym}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.2 + i * 0.05 }}
                          className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-white/[0.02]"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-[11px] font-bold text-white w-12">{s.sym}</span>
                            <span className="text-[10px] text-white/20">{s.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <AnimatedSparkline positive={s.chg >= 0} w={48} h={16} />
                            <span className="font-mono text-[11px] font-semibold text-white w-16 text-right">${s.price.toFixed(2)}</span>
                            <span className={`font-mono text-[10px] font-semibold w-14 text-right ${s.chg >= 0 ? "text-[#00F0FF]" : "text-[#FF3B7A]"}`}>
                              {s.chg >= 0 ? "+" : ""}{s.chg.toFixed(2)}%
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* AI Digest */}
                  <div className="col-span-2 rounded-xl bg-white/[0.02] border border-white/[0.04] p-4 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#6C5CE7] via-[#A29BFE] to-transparent" />
                    <div className="pl-2">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 rounded-md bg-[#6C5CE7]/20 flex items-center justify-center">
                          <Brain className="h-3.5 w-3.5 text-[#A29BFE]" />
                        </div>
                        <span className="text-[11px] font-semibold text-white/50 uppercase tracking-wider">AI Digest</span>
                        <span className="text-[9px] uppercase tracking-widest text-[#A29BFE] font-bold bg-[#6C5CE7]/10 px-1.5 py-0.5 rounded-md">Live</span>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[11px] text-white/40 leading-relaxed">
                          Markets rallied on strong retail sales. NASDAQ up <span className="text-[#00F0FF] font-mono font-semibold">+1.54%</span>.
                          Bond yields rose as investors digest consumer resilience.
                        </p>
                        <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02] border border-white/[0.03]">
                          <span className="shrink-0 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20">NVDA</span>
                          <span className="text-[10px] text-white/35 leading-relaxed">Data center demand outpacing supply 3:1</span>
                        </div>
                        <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02] border border-white/[0.03]">
                          <span className="shrink-0 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#FF3B7A]/10 text-[#FF3B7A] border border-[#FF3B7A]/20">TSLA</span>
                          <span className="text-[10px] text-white/35 leading-relaxed">EU market share fell to 14% amid competition</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ================================================================== */}
      {/* SCROLLING TICKER                                                    */}
      {/* ================================================================== */}
      <div className="relative z-10 py-5 border-y border-white/[0.03] overflow-hidden bg-white/[0.01]">
        <div className="flex whitespace-nowrap" style={{ transform: `translateX(${tickerOffset}px)` }}>
          {[...liveStocks, ...liveStocks, ...liveStocks, ...liveStocks].map((s, i) => (
            <div key={i} className="inline-flex items-center gap-3 mx-8">
              <span className="font-mono text-xs font-bold text-white/50">{s.sym}</span>
              <span className="font-mono text-xs text-white/30">${s.price.toFixed(2)}</span>
              <span className={`font-mono text-[11px] font-semibold ${s.chg >= 0 ? "text-[#00F0FF]/70" : "text-[#FF3B7A]/70"}`}>
                {s.chg >= 0 ? "+" : ""}{s.chg.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================== */}
      {/* STATS                                                               */}
      {/* ================================================================== */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { ref: tradersCount.ref, val: tradersCount.count.toLocaleString(), suffix: "+", label: "Active Traders", icon: Users },
            { ref: dataCount.ref, val: dataCount.count.toString(), suffix: "M+", label: "Data Points / Day", icon: Globe },
            { ref: uptimeCount.ref, val: uptimeCount.count.toString(), suffix: ".9%", label: "Uptime SLA", icon: Shield },
            { ref: null, val: "<50", suffix: "ms", label: "Avg Latency", icon: Zap },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <FadeInSection key={stat.label} delay={i * 0.1} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#6C5CE7]/10 border border-[#6C5CE7]/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-[#A29BFE]" />
                  </div>
                </div>
                <p className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                  <span ref={stat.ref}>{stat.val}</span>
                  <span className="text-[#A29BFE]">{stat.suffix}</span>
                </p>
                <p className="text-sm text-white/25 mt-1">{stat.label}</p>
              </FadeInSection>
            );
          })}
        </div>
      </section>

      {/* ================================================================== */}
      {/* FEATURES                                                            */}
      {/* ================================================================== */}
      <section id="features" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeInSection className="text-center mb-16">
            <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-[#A29BFE] font-bold mb-4 px-3 py-1 rounded-full bg-[#6C5CE7]/10 border border-[#6C5CE7]/15">
              Features
            </span>
            <h2 className="text-3xl sm:text-[2.75rem] font-display font-extrabold leading-tight mb-5">
              Everything You Need.
              <br />
              <span className="bg-gradient-to-r from-[#6C5CE7] via-[#A29BFE] to-[#00F0FF] bg-clip-text text-transparent">
                Nothing You Don&apos;t.
              </span>
            </h2>
            <p className="text-white/30 max-w-xl mx-auto text-[15px] leading-relaxed">
              Institutional-quality market analysis tools, powered by AI, packaged for individual investors and active traders.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <FadeInSection
                  key={f.title}
                  delay={i * 0.06}
                  className={`group relative rounded-2xl bg-white/[0.02] border border-white/[0.05] p-6 hover:border-white/[0.1] transition-all duration-500 hover:translate-y-[-3px] hover:shadow-[0_16px_48px_rgba(0,0,0,0.3)] ${
                    i === 0 || i === 3 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none" style={{ background: f.color }} />
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(90deg, transparent, ${f.color}40, transparent)` }} />

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${f.color}15`, border: `1px solid ${f.color}20` }}>
                      <Icon className="h-5 w-5" style={{ color: f.color }} />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-md" style={{ color: `${f.color}90`, background: `${f.color}10` }}>
                      {f.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-white mb-2 text-[15px]">{f.title}</h3>
                  <p className="text-[13px] text-white/30 leading-relaxed">{f.desc}</p>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* HOW IT WORKS                                                        */}
      {/* ================================================================== */}
      <section className="relative z-10 py-24 px-6 border-t border-white/[0.03]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection className="text-center mb-16">
            <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-[#00F0FF] font-bold mb-4 px-3 py-1 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/15">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-[2.75rem] font-display font-extrabold leading-tight">
              From Sign-Up to Alpha
              <br />
              <span className="text-white/30">in Under 2 Minutes</span>
            </h2>
          </FadeInSection>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#6C5CE7]/30 via-[#A29BFE]/20 to-transparent hidden sm:block" />

            {[
              { step: "01", title: "Create Your Free Account", desc: "Sign up in seconds with email or Google. No credit card needed to start your 14-day Pro trial.", icon: Users, color: "#6C5CE7" },
              { step: "02", title: "Build Your Watchlist", desc: "Add the stocks you care about. Stoa instantly starts tracking prices, news, and AI sentiment for each one.", icon: Eye, color: "#00F0FF" },
              { step: "03", title: "Get AI-Powered Insights", desc: "Ask Stoa AI anything. Get real-time analysis, options flow alerts, and personalized trade ideas delivered to you.", icon: Brain, color: "#A29BFE" },
              { step: "04", title: "Trade with Confidence", desc: "Make informed decisions backed by institutional-grade data and AI. Track your performance with advanced portfolio analytics.", icon: Target, color: "#FFB224" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeInSection key={item.step} delay={i * 0.1} className={`relative flex items-start gap-6 mb-12 last:mb-0 ${i % 2 === 1 ? "md:flex-row-reverse md:text-right" : ""}`}>
                  <div className="relative z-10 shrink-0">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center border" style={{ background: `${item.color}10`, borderColor: `${item.color}20` }}>
                      <Icon className="h-7 w-7" style={{ color: item.color }} />
                    </div>
                  </div>
                  <div className="pt-2">
                    <span className="text-[11px] font-mono font-bold tracking-wider" style={{ color: item.color }}>
                      STEP {item.step}
                    </span>
                    <h3 className="font-display font-bold text-white text-lg mt-1 mb-2">{item.title}</h3>
                    <p className="text-sm text-white/30 leading-relaxed max-w-md">{item.desc}</p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* TESTIMONIALS                                                        */}
      {/* ================================================================== */}
      <section id="testimonials" className="relative z-10 py-24 px-6 border-t border-white/[0.03]">
        <div className="max-w-6xl mx-auto">
          <FadeInSection className="text-center mb-16">
            <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-[#FFB224] font-bold mb-4 px-3 py-1 rounded-full bg-[#FFB224]/10 border border-[#FFB224]/15">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-[2.75rem] font-display font-extrabold leading-tight mb-4">
              Loved by <span className="text-gradient-primary">10,000+</span> Traders
            </h2>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeInSection key={t.name} delay={i * 0.1}>
                <div className="relative h-full rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 hover:border-white/[0.1] transition-all duration-300">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-[#FFB224] text-[#FFB224]" />
                    ))}
                  </div>
                  <p className="text-[14px] text-white/50 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C5CE7]/30 to-[#A29BFE]/20 border border-[#6C5CE7]/20 flex items-center justify-center">
                      <span className="text-xs font-bold text-[#A29BFE] font-display">{t.avatar}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-[11px] text-white/25">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* PRICING                                                             */}
      {/* ================================================================== */}
      <section id="pricing" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeInSection className="text-center mb-12">
            <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-[#A29BFE] font-bold mb-4 px-3 py-1 rounded-full bg-[#6C5CE7]/10 border border-[#6C5CE7]/15">
              Pricing
            </span>
            <h2 className="text-3xl sm:text-[2.75rem] font-display font-extrabold leading-tight mb-5">
              Invest in Your Edge
            </h2>
            <p className="text-white/30 max-w-lg mx-auto text-[15px] mb-8">
              Start free. Upgrade when you&apos;re ready. Cancel anytime.
            </p>

            {/* Billing toggle */}
            <div className="inline-flex items-center gap-3 p-1 rounded-full bg-white/[0.03] border border-white/[0.05]">
              <button
                onClick={() => setBillingAnnual(false)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${!billingAnnual ? "bg-[#6C5CE7]/20 text-[#A29BFE] border border-[#6C5CE7]/20" : "text-white/30 hover:text-white/50"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingAnnual(true)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${billingAnnual ? "bg-[#6C5CE7]/20 text-[#A29BFE] border border-[#6C5CE7]/20" : "text-white/30 hover:text-white/50"}`}
              >
                Annual
                <span className="text-[10px] font-bold text-[#00F0FF] bg-[#00F0FF]/10 px-1.5 py-0.5 rounded-md">-20%</span>
              </button>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
            {plans.map((plan, i) => {
              const Icon = plan.icon;
              const price = billingAnnual ? plan.annual : plan.price;
              return (
                <FadeInSection key={plan.name} delay={i * 0.1}>
                  <div
                    className={`relative rounded-2xl p-[1px] transition-all duration-500 ${
                      plan.popular
                        ? "bg-gradient-to-b from-[#6C5CE7]/50 via-[#A29BFE]/20 to-transparent shadow-[0_0_60px_rgba(108,92,231,0.15)]"
                        : ""
                    }`}
                  >
                    <div
                      className={`relative rounded-2xl p-7 h-full ${
                        plan.popular
                          ? "bg-[#0a0a14]"
                          : "bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.08]"
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                          <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-[11px] font-bold text-white shadow-[0_0_20px_rgba(108,92,231,0.4)] uppercase tracking-wider">
                            Most Popular
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 rounded-xl bg-[#6C5CE7]/10 border border-[#6C5CE7]/15 flex items-center justify-center">
                          <Icon className="h-5 w-5 text-[#A29BFE]" />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-white text-lg">{plan.name}</h3>
                          <p className="text-[11px] text-white/25">{plan.desc}</p>
                        </div>
                      </div>

                      <div className="mb-6 flex items-baseline gap-1">
                        <span className="text-4xl font-display font-extrabold text-white">${price}</span>
                        <span className="text-sm text-white/25">/month</span>
                        {billingAnnual && plan.price > 0 && (
                          <span className="ml-2 text-xs text-white/20 line-through">${plan.price}</span>
                        )}
                      </div>

                      <ul className="space-y-3 mb-8">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5">
                            <Check className="h-4 w-4 text-[#00F0FF] shrink-0 mt-0.5" />
                            <span className="text-[13px] text-white/40">{f}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/register"
                        className={`block w-full text-center py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                          plan.popular
                            ? "bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white hover:shadow-[0_0_30px_rgba(108,92,231,0.4)] hover:scale-[1.02]"
                            : "bg-white/[0.04] border border-white/[0.06] text-white/60 hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        {plan.cta}
                      </Link>
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>

          <FadeInSection delay={0.3} className="text-center mt-8">
            <p className="text-[13px] text-white/20">
              All plans include SSL encryption, SOC 2 compliance, and 24/7 infrastructure monitoring.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* ================================================================== */}
      {/* FAQ                                                                 */}
      {/* ================================================================== */}
      <section id="faq" className="relative z-10 py-24 px-6 border-t border-white/[0.03]">
        <div className="max-w-2xl mx-auto">
          <FadeInSection className="text-center mb-12">
            <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-white/30 font-bold mb-4">FAQ</span>
            <h2 className="text-3xl font-display font-extrabold">Common Questions</h2>
          </FadeInSection>

          <FadeInSection>
            <div className="rounded-2xl bg-white/[0.02] border border-white/[0.05] px-6">
              {faqs.map((faq) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ================================================================== */}
      {/* FINAL CTA                                                           */}
      {/* ================================================================== */}
      <section className="relative z-10 py-24 px-6">

        <FadeInSection className="relative max-w-3xl mx-auto text-center">
          <div className="rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.06] p-12 sm:p-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#6C5CE7]/40 to-transparent" />
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold mb-4">
              Ready to Get Your
              <br />
              <span className="bg-gradient-to-r from-[#6C5CE7] via-[#A29BFE] to-[#00F0FF] bg-clip-text text-transparent">
                Unfair Advantage
              </span>
              ?
            </h2>
            <p className="text-white/30 mb-8 max-w-md mx-auto text-[15px]">
              Join 10,000+ traders using AI to make smarter, faster decisions. Start your free trial today.
            </p>
            <Link
              href="/register"
              className="group inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white font-bold text-base hover:shadow-[0_0_50px_rgba(108,92,231,0.5)] transition-all duration-300 hover:scale-[1.03]"
            >
              Start Free — 14 Day Trial
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-[11px] text-white/15 mt-4">No credit card required &middot; Cancel anytime</p>
          </div>
        </FadeInSection>
      </section>

      {/* ================================================================== */}
      {/* FOOTER                                                              */}
      {/* ================================================================== */}
      <footer className="relative z-10 border-t border-white/[0.04] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2.5 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE]">
                  <span className="text-sm font-bold text-white font-display">S</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-[#A29BFE] to-[#6C5CE7] bg-clip-text text-transparent font-display">
                  Stoa
                </span>
              </Link>
              <p className="text-sm text-white/20 leading-relaxed max-w-xs">
                AI-powered market intelligence for smarter investment decisions. Built for traders, by traders.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-xs uppercase tracking-wider text-white/40 font-semibold mb-4">Product</h4>
              <ul className="space-y-2.5 text-sm text-white/20">
                <li><a href="#features" className="hover:text-white/50 transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white/50 transition-colors">Pricing</a></li>
                <li><Link href="/dashboard" className="hover:text-white/50 transition-colors">Demo</Link></li>
                <li><span className="text-white/10">API Docs</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider text-white/40 font-semibold mb-4">Company</h4>
              <ul className="space-y-2.5 text-sm text-white/20">
                <li><span className="hover:text-white/50 transition-colors cursor-pointer">About</span></li>
                <li><span className="hover:text-white/50 transition-colors cursor-pointer">Blog</span></li>
                <li><span className="hover:text-white/50 transition-colors cursor-pointer">Careers</span></li>
                <li><span className="hover:text-white/50 transition-colors cursor-pointer">Contact</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider text-white/40 font-semibold mb-4">Legal</h4>
              <ul className="space-y-2.5 text-sm text-white/20">
                <li><span className="hover:text-white/50 transition-colors cursor-pointer">Privacy</span></li>
                <li><span className="hover:text-white/50 transition-colors cursor-pointer">Terms</span></li>
                <li><span className="hover:text-white/50 transition-colors cursor-pointer">Security</span></li>
                <li><span className="hover:text-white/50 transition-colors cursor-pointer">GDPR</span></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.03]">
            <p className="text-xs text-white/15">&copy; 2026 Stoa Technologies, Inc. All rights reserved.</p>
            <p className="text-[10px] text-white/10">
              Stoa provides analysis, not financial advice. Past performance does not guarantee future results.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
