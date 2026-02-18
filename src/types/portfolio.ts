export interface Portfolio {
  id: string;
  name: string;
  total_value: number;
  total_cost: number;
  total_gain: number;
  total_gain_percent: number;
  day_change: number;
  day_change_percent: number;
  holdings_count: number;
  created_at: string;
  updated_at: string;
}

export interface Holding {
  id: string;
  portfolio_id: string;
  symbol: string;
  name: string;
  shares: number;
  cost_basis: number;
  total_cost: number;
  current_price: number;
  market_value: number;
  gain: number;
  gain_percent: number;
  day_change: number;
  day_change_percent: number;
  weight: number;
  acquired_date: string;
  created_at: string;
}

export interface Transaction {
  id: string;
  portfolio_id: string;
  symbol: string;
  type: "buy" | "sell";
  shares: number;
  price: number;
  total: number;
  date: string;
  created_at: string;
}

export interface Performance {
  portfolio_id: string;
  period: string;
  performance: {
    total_return: number;
    time_weighted_return: number;
    money_weighted_return: number;
    annualized_return: number;
    sharpe_ratio: number;
    sortino_ratio: number;
    max_drawdown: number;
    volatility: number;
    beta: number;
    alpha: number;
  };
  benchmark: {
    symbol: string;
    total_return: number;
    annualized_return: number;
    sharpe_ratio: number;
  };
  allocation: {
    by_sector: SectorAllocation[];
  };
  daily_returns: DailyReturn[];
}

export interface SectorAllocation {
  sector: string;
  weight: number;
  value: number;
}

export interface DailyReturn {
  date: string;
  portfolio_return: number;
  benchmark_return: number;
}
