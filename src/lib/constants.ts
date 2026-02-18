export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/v1";

export const WS_URL =
  process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080/v1/ws";

export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const SUBSCRIPTION_TIERS = [
  {
    id: "free",
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      "5 watchlist stocks",
      "Delayed quotes (15 min)",
      "Basic news feed",
      "Daily AI market digest",
    ],
    limits: {
      watchlist: 5,
      alerts: 3,
      aiQueries: 0,
      wsConnections: 0,
    },
  },
  {
    id: "plus",
    name: "Plus",
    monthlyPrice: 9.99,
    annualPrice: 99,
    monthlyPriceId: "price_plus_monthly",
    annualPriceId: "price_plus_annual",
    features: [
      "Unlimited watchlist",
      "Real-time quotes",
      "AI stock analysis",
      "Options chain data",
      "5 AI queries per day",
      "1 WebSocket connection",
    ],
    limits: {
      watchlist: -1,
      alerts: 20,
      aiQueries: 5,
      wsConnections: 1,
    },
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 29.99,
    annualPrice: 249,
    monthlyPriceId: "price_pro_monthly",
    annualPriceId: "price_pro_annual",
    popular: true,
    features: [
      "Everything in Plus",
      "Portfolio tracking & analytics",
      "Advanced alerts (volume, AI signals)",
      "50 AI queries per day",
      "Options unusual activity",
      "3 WebSocket connections",
      "Priority support",
    ],
    limits: {
      watchlist: -1,
      alerts: -1,
      aiQueries: 50,
      wsConnections: 3,
    },
  },
] as const;

export const CHART_TIMEFRAMES = [
  { label: "1D", interval: "5m", range: "1d" },
  { label: "1W", interval: "15m", range: "5d" },
  { label: "1M", interval: "1h", range: "1mo" },
  { label: "3M", interval: "1d", range: "3mo" },
  { label: "1Y", interval: "1d", range: "1y" },
  { label: "5Y", interval: "1w", range: "5y" },
  { label: "All", interval: "1M", range: "max" },
] as const;

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: "LayoutDashboard" },
  { label: "Stocks", href: "/stocks", icon: "TrendingUp" },
  { label: "Options", href: "/options", icon: "BarChart3" },
  { label: "News", href: "/news", icon: "Newspaper" },
  { label: "Portfolio", href: "/portfolio", icon: "PieChart" },
  { label: "Alerts", href: "/alerts", icon: "Bell" },
  { label: "AI Chat", href: "/chat", icon: "MessageSquare" },
  { label: "Calendar", href: "/calendar", icon: "Calendar" },
  { label: "Settings", href: "/settings", icon: "Settings" },
] as const;
