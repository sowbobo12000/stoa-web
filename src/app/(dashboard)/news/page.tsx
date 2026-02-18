"use client";

import { useState, useEffect } from "react";
import { Newspaper, Clock, ExternalLink, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { getNews } from "@/lib/api/news";

const categories = ["All", "Technology", "Finance", "Healthcare", "Energy", "Crypto"];
const sentimentFilters = ["All", "Bullish", "Bearish", "Neutral"];

const mockNews = [
  {
    id: 1,
    title: "Fed Signals Potential Rate Cut as Inflation Cools to 2.3%",
    source: "Reuters",
    category: "Finance",
    sentiment: "Bullish" as const,
    time: "2h ago",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop",
    summary: "Federal Reserve officials indicated openness to reducing interest rates amid cooling inflation data, boosting market optimism across equities.",
  },
  {
    id: 2,
    title: "NVIDIA Unveils Next-Gen AI Chip with 3x Performance Gains",
    source: "Bloomberg",
    category: "Technology",
    sentiment: "Bullish" as const,
    time: "4h ago",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop",
    summary: "NVIDIA announced its latest Blackwell Ultra GPU architecture, claiming a threefold improvement in AI inference workloads.",
  },
  {
    id: 3,
    title: "Oil Prices Surge on Middle East Supply Disruption Fears",
    source: "CNBC",
    category: "Energy",
    sentiment: "Bearish" as const,
    time: "5h ago",
    image: "https://images.unsplash.com/photo-1474314170901-f351b68f544f?w=400&h=250&fit=crop",
    summary: "Crude oil futures jumped 4.2% amid growing concerns over supply chain disruptions in the Middle East affecting global markets.",
  },
  {
    id: 4,
    title: "Bitcoin ETF Inflows Reach Record $2.1B in Single Week",
    source: "CoinDesk",
    category: "Crypto",
    sentiment: "Bullish" as const,
    time: "6h ago",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=250&fit=crop",
    summary: "Institutional demand for Bitcoin spot ETFs continues to surge with record weekly inflows, pushing BTC price above $98,000.",
  },
  {
    id: 5,
    title: "Pfizer Reports Mixed Q4 Earnings, Guidance Disappoints",
    source: "MarketWatch",
    category: "Healthcare",
    sentiment: "Bearish" as const,
    time: "8h ago",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=250&fit=crop",
    summary: "Pfizer beat revenue estimates but provided weaker-than-expected guidance for 2026, citing declining vaccine demand and pipeline uncertainties.",
  },
  {
    id: 6,
    title: "S&P 500 Closes Flat as Investors Await Earnings Season",
    source: "WSJ",
    category: "Finance",
    sentiment: "Neutral" as const,
    time: "10h ago",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=250&fit=crop",
    summary: "Major indices finished largely unchanged in a quiet session ahead of a heavy week of corporate earnings reports.",
  },
];

const sentimentConfig = {
  Bullish: { color: "var(--color-gain)", icon: TrendingUp, bg: "bg-gain/10", text: "text-gain", border: "border-gain/20" },
  Bearish: { color: "var(--color-loss)", icon: TrendingDown, bg: "bg-loss/10", text: "text-loss", border: "border-loss/20" },
  Neutral: { color: "var(--color-text-secondary)", icon: Minus, bg: "bg-surface-elevated", text: "text-text-secondary", border: "border-border" },
};

function mapCategory(category: string): string {
  const mapping: Record<string, string> = {
    earnings: "Finance",
    analyst: "Finance",
    insider: "Finance",
    macro: "Finance",
    general: "Technology",
  };
  return mapping[category] || "Technology";
}

function mapSentiment(sentiment?: string): "Bullish" | "Bearish" | "Neutral" {
  if (sentiment === "positive") return "Bullish";
  if (sentiment === "negative") return "Bearish";
  return "Neutral";
}

function formatTimeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSentiment, setActiveSentiment] = useState("All");
  const [articles, setArticles] = useState(mockNews);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const response = await getNews({ limit: 20 });
        if (response.data && response.data.length > 0) {
          setArticles(response.data.map((a) => ({
            id: a.id as unknown as number,
            title: a.title,
            source: a.source,
            category: mapCategory(a.category),
            sentiment: mapSentiment(a.ai_analysis?.sentiment) as "Bullish" | "Bearish" | "Neutral",
            time: formatTimeAgo(a.published_at),
            image: a.image_url || "",
            summary: a.ai_analysis?.summary || "",
          })));
        }
      } catch (e) {
        // Keep mock data as fallback
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  const filteredNews = articles.filter((article) => {
    const categoryMatch = activeCategory === "All" || article.category === activeCategory;
    const sentimentMatch = activeSentiment === "All" || article.sentiment === activeSentiment;
    return categoryMatch && sentimentMatch;
  });

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Title */}
      <div
        className="flex items-center gap-3 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out forwards" }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
          <Newspaper className="h-5 w-5 text-accent-foreground" />
        </div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Market News</h1>
      </div>

      {/* Filter Bar */}
      <div
        className="glass-card rounded-2xl p-4 opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out 100ms forwards" }}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary/15 text-accent-foreground border border-primary/30"
                    : "bg-surface text-text-secondary border border-border hover:border-border hover:text-text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sentiment Pills */}
          <div className="flex flex-wrap gap-2 sm:ml-auto">
            {sentimentFilters.map((sentiment) => {
              const config = sentimentConfig[sentiment as keyof typeof sentimentConfig];
              return (
                <button
                  key={sentiment}
                  onClick={() => setActiveSentiment(sentiment)}
                  className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeSentiment === sentiment
                      ? sentiment === "All"
                        ? "bg-surface-elevated text-text-primary border border-border"
                        : `${config?.bg} ${config?.text} border ${config?.border}`
                      : "bg-surface text-text-secondary border border-border hover:border-border hover:text-text-primary"
                  }`}
                >
                  {sentiment}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNews.map((article, i) => {
          const sentConf = sentimentConfig[article.sentiment];
          const SentIcon = sentConf.icon;

          return (
            <div
              key={article.id}
              className="group glass-card rounded-2xl overflow-hidden hover:border-border transition-all duration-300 cursor-pointer opacity-0"
              style={{ animation: `fadeSlideUp 0.5s ease-out ${200 + i * 100}ms forwards` }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden bg-surface">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(${article.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                {/* Sentiment Badge */}
                <div className={`absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border ${sentConf.bg} ${sentConf.text} ${sentConf.border} backdrop-blur-sm`}>
                  <SentIcon className="h-3 w-3" />
                  {article.sentiment}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-accent-foreground">{article.source}</span>
                  <span className="text-text-tertiary">|</span>
                  <span className="flex items-center gap-1 text-xs text-text-tertiary">
                    <Clock className="h-3 w-3" />
                    {article.time}
                  </span>
                  <span className="text-text-tertiary">|</span>
                  <span className="text-xs text-text-tertiary">{article.category}</span>
                </div>

                <h3 className="font-display font-semibold text-text-primary text-base leading-snug group-hover:text-accent-foreground transition-colors duration-200">
                  {article.title}
                </h3>

                <p className="text-sm text-text-secondary mt-2 leading-relaxed line-clamp-2">
                  {article.summary}
                </p>

                <div className="flex items-center gap-1 mt-3 text-xs text-text-tertiary group-hover:text-accent-foreground transition-colors">
                  Read more <ExternalLink className="h-3 w-3" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredNews.length === 0 && (
        <div className="glass-card rounded-2xl p-12 text-center">
          <Newspaper className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="font-display font-semibold text-text-primary text-lg">No articles found</h3>
          <p className="text-sm text-text-secondary mt-1">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
