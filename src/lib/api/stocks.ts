import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api";
import type { Stock, Quote, ChartData, Financials, SearchResult } from "@/types/stock";

export async function getStock(symbol: string) {
  const response = await apiClient.get<ApiResponse<Stock>>(
    `/stocks/${symbol}`
  );
  return response.data;
}

export async function getQuote(symbol: string) {
  const response = await apiClient.get<ApiResponse<Quote>>(
    `/stocks/${symbol}/quote`
  );
  return response.data;
}

export async function getChart(
  symbol: string,
  params?: {
    interval?: string;
    range?: string;
    from?: string;
    to?: string;
    indicators?: string;
  }
) {
  const response = await apiClient.get<ApiResponse<ChartData>>(
    `/stocks/${symbol}/chart`,
    { params }
  );
  return response.data;
}

export async function getFinancials(
  symbol: string,
  params?: {
    period?: "annual" | "quarterly";
    statement?: "income" | "balance" | "cashflow" | "ratios";
    limit?: number;
  }
) {
  const response = await apiClient.get<ApiResponse<Financials>>(
    `/stocks/${symbol}/financials`,
    { params }
  );
  return response.data;
}

export async function searchStocks(query: string): Promise<SearchResult[]> {
  try {
    const response = await apiClient.get<ApiResponse<{ query: string; results: Record<string, SearchResult[]>; total_results: Record<string, number> }>>(
      "/search",
      { params: { q: query, type: "ticker", limit: 10 } }
    );
    // Backend returns { results: { tickers: [...] } } or empty {}
    const tickers = response.data?.results?.tickers;
    if (Array.isArray(tickers)) return tickers;

    // Fallback: search through demo provider stocks locally
    const q = query.toUpperCase();
    const DEMO_STOCKS: SearchResult[] = [
      { symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "MSFT", name: "Microsoft Corp.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "GOOGL", name: "Alphabet Inc.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "AMZN", name: "Amazon.com Inc.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "NVDA", name: "NVIDIA Corp.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "META", name: "Meta Platforms Inc.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "TSLA", name: "Tesla Inc.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "NFLX", name: "Netflix Inc.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "AMD", name: "AMD Inc.", exchange: "NASDAQ", match_score: 1 },
      { symbol: "CRM", name: "Salesforce Inc.", exchange: "NYSE", match_score: 1 },
      { symbol: "PLTR", name: "Palantir Technologies", exchange: "NYSE", match_score: 1 },
      { symbol: "COIN", name: "Coinbase Global", exchange: "NASDAQ", match_score: 1 },
      { symbol: "SOFI", name: "SoFi Technologies", exchange: "NASDAQ", match_score: 1 },
      { symbol: "SPY", name: "SPDR S&P 500 ETF", exchange: "NYSE", match_score: 1 },
      { symbol: "QQQ", name: "Invesco QQQ Trust", exchange: "NASDAQ", match_score: 1 },
    ];
    return DEMO_STOCKS.filter(
      (s) => s.symbol.includes(q) || s.name.toUpperCase().includes(q)
    );
  } catch {
    return [];
  }
}
