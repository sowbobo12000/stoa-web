"use client";

import { SentimentBadge } from "@/components/stock/sentiment-badge";
import { Clock } from "lucide-react";
import { formatDate, cn } from "@/lib/utils";

interface NewsCardProps {
  title: string;
  source: string;
  publishedAt: string;
  symbols: string[];
  sentiment: "positive" | "negative" | "neutral";
  sentimentScore: number;
  summary: string;
  imageUrl?: string;
  url?: string;
}

export function NewsCard({
  title,
  source,
  publishedAt,
  symbols,
  sentiment,
  sentimentScore,
  summary,
  imageUrl,
  url,
}: NewsCardProps) {
  return (
    <div
      className={cn(
        "group glass-card rounded-2xl",
        "transition-all duration-300 ease-out",
        "hover:border-border hover:-translate-y-0.5 hover:bg-surface-elevated"
      )}
    >
      <div className="p-4">
        <div className="flex gap-4">
          {/* Image */}
          {imageUrl && (
            <div className="hidden sm:block shrink-0">
              <div className="relative h-24 w-32 rounded-xl overflow-hidden">
                <img
                  src={imageUrl}
                  alt={title}
                  className="h-full w-full object-cover"
                />
                {/* Glass overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>
          )}

          <div className="flex-1 min-w-0">
            {/* Title + Sentiment */}
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-medium text-text-primary text-sm leading-snug line-clamp-2">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent-foreground transition-colors"
                  >
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h3>
              <div className="flex-shrink-0">
                <SentimentBadge
                  sentiment={sentiment}
                  score={sentimentScore}
                />
              </div>
            </div>

            {/* Summary */}
            <p className="text-xs text-text-secondary mt-1.5 line-clamp-2 leading-relaxed">
              {summary}
            </p>

            {/* Meta row */}
            <div className="flex items-center gap-3 mt-2.5">
              <span className="text-xs text-text-tertiary">{source}</span>
              <div className="flex items-center gap-1 text-xs text-text-tertiary">
                <Clock className="h-3 w-3" />
                <span className="font-mono">
                  {formatDate(publishedAt, "relative")}
                </span>
              </div>

              {/* Symbol pills */}
              {symbols.map((sym) => (
                <span
                  key={sym}
                  className="px-1.5 py-0.5 rounded-md bg-surface-elevated border border-border text-[10px] font-mono text-text-secondary"
                >
                  {sym}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
