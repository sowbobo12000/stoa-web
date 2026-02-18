export interface User {
  id: string;
  email: string;
  name: string;
  tier: "free" | "plus" | "pro" | "elite";
  subscription?: {
    plan: string;
    status: "active" | "canceled" | "past_due" | "trialing";
    billing_cycle: "monthly" | "annual";
    current_period_end: string;
    cancel_at_period_end: boolean;
  };
  usage?: {
    ai_queries_today: number;
    ai_queries_limit: number;
    watchlist_count: number;
    watchlist_limit: number;
    alert_count: number;
    alert_limit: number;
  };
  preferences?: UserPreferences;
  created_at: string;
  last_login_at: string;
}

export interface UserPreferences {
  timezone: string;
  default_chart_interval: string;
  theme: "dark" | "light" | "system";
  notifications: {
    push: boolean;
    email_digest: boolean;
    email_alerts: boolean;
  };
}

export interface AuthResponse {
  user: User;
  tokens: {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    token_type: string;
  };
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  accept_terms: boolean;
}
