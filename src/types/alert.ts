export type AlertType =
  | "price_above"
  | "price_below"
  | "percent_change"
  | "volume_spike"
  | "ai_signal"
  | "earnings_event"
  | "insider_activity"
  | "custom_expression";

export interface Alert {
  id: string;
  symbol: string;
  type: AlertType;
  condition: AlertCondition;
  status: "active" | "triggered" | "expired" | "paused";
  delivery: ("push" | "email" | "webhook")[];
  note?: string;
  webhook_url?: string;
  created_at: string;
  triggered_at: string | null;
  trigger_count: number;
  repeat: boolean;
}

export interface AlertCondition {
  operator?: ">=" | "<=" | ">" | "<" | "==" | "!=";
  value?: number;
  period?: string;
  multiplier?: number;
  baseline?: string;
  signal_type?: string;
  min_score?: number;
  min_value?: number;
  transaction_type?: string;
  expression?: string;
}

export interface CreateAlertRequest {
  symbol: string;
  type: AlertType;
  condition: AlertCondition;
  delivery: ("push" | "email" | "webhook")[];
  repeat?: boolean;
  note?: string;
  webhook_url?: string;
}
