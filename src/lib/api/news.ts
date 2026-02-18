import { apiClient } from "./client";
import type { PaginatedResponse } from "@/types/api";
import type { NewsArticle } from "@/types/news";

export async function getNews(params?: {
  symbols?: string;
  sector?: string;
  category?: string;
  min_score?: number;
  sentiment?: string;
  limit?: number;
  cursor?: string;
}) {
  const response = await apiClient.get<PaginatedResponse<NewsArticle>>(
    "/news",
    { params }
  );
  return response;
}

export async function getNewsBySymbol(
  symbol: string,
  params?: {
    limit?: number;
    cursor?: string;
  }
) {
  const response = await apiClient.get<PaginatedResponse<NewsArticle>>(
    `/news/${symbol}`,
    { params }
  );
  return response;
}
