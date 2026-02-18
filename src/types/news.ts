export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  url: string;
  image_url?: string;
  published_at: string;
  symbols: string[];
  category: "earnings" | "analyst" | "insider" | "macro" | "general";
  ai_analysis: {
    relevance_score: number;
    sentiment: "positive" | "negative" | "neutral";
    sentiment_score: number;
    summary: string;
    key_entities: string[];
    impact_assessment: string;
  };
}

export interface SentimentScore {
  sentiment: "positive" | "negative" | "neutral";
  score: number;
  label: string;
}
