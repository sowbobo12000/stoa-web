export interface Stock {
  symbol: string;
  name: string;
  exchange: string;
  currency: string;
  sector: string;
  industry: string;
  description: string;
  market_cap: number;
  enterprise_value: number;
  shares_outstanding: number;
  float_shares: number;
  pe_ratio: number;
  forward_pe: number;
  peg_ratio: number;
  dividend_yield: number;
  beta: number;
  "52w_high": number;
  "52w_low": number;
  avg_volume_10d: number;
  avg_volume_90d: number;
  earnings: {
    next_date: string;
    eps_estimate: number;
    revenue_estimate: number;
  };
  stoa_score: {
    overall: number;
    fundamental: number;
    technical: number;
    sentiment: number;
    updated_at: string;
  };
}

export interface Quote {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volume: number;
  vwap?: number;
  bid?: number;
  bid_size?: number;
  ask?: number;
  ask_size?: number;
  timestamp?: string;
  market_status?: "open" | "closed" | "pre" | "post";
  delayed?: boolean;
  updatedAt?: Date;
}

export interface Bar {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface ChartData {
  symbol: string;
  interval: string;
  bars: Bar[];
  indicators?: Record<string, (number | null)[]>;
}

export interface Financials {
  symbol: string;
  period: "annual" | "quarterly";
  statement: "income" | "balance" | "cashflow" | "ratios";
  currency: string;
  filings: FinancialFiling[];
}

export interface FinancialFiling {
  fiscal_year: number;
  fiscal_quarter: number | null;
  period_end: string;
  revenue: number;
  cost_of_revenue: number;
  gross_profit: number;
  gross_margin: number;
  operating_income: number;
  operating_margin: number;
  net_income: number;
  net_margin: number;
  eps_basic: number;
  eps_diluted: number;
  shares_basic: number;
  shares_diluted: number;
  ebitda: number;
  research_development: number;
  filed_date: string;
}

export interface OptionsChain {
  symbol: string;
  underlying_price: number;
  expirations: string[];
  selected_expiration: string;
  days_to_expiration: number;
  chain: OptionsContract[];
}

export interface OptionsContract {
  contract_symbol: string;
  type: "call" | "put";
  strike: number;
  expiration: string;
  last_price: number;
  bid: number;
  ask: number;
  change: number;
  change_percent: number;
  volume: number;
  open_interest: number;
  implied_volatility: number;
  greeks: {
    delta: number;
    gamma: number;
    theta: number;
    vega: number;
    rho: number;
  };
  in_the_money: boolean;
}

export interface SearchResult {
  symbol: string;
  name: string;
  exchange: string;
  sector?: string;
  market_cap?: number;
  match_score: number;
}
