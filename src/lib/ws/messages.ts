// Server -> Client message types
export type WebSocketMessageType =
  | "quote"
  | "trade"
  | "news"
  | "alert"
  | "ai_signal"
  | "system";

export interface BaseMessage {
  type: WebSocketMessageType;
  channel: string;
  timestamp: string;
  sequence: number;
}

export interface QuoteMessage extends BaseMessage {
  type: "quote";
  data: {
    symbol: string;
    price: number;
    change: number;
    change_percent: number;
    bid: number;
    bid_size: number;
    ask: number;
    ask_size: number;
    volume: number;
    vwap: number;
  };
}

export interface TradeMessage extends BaseMessage {
  type: "trade";
  data: {
    symbol: string;
    price: number;
    size: number;
    exchange: string;
    conditions: string[];
    tape: string;
  };
}

export interface NewsMessage extends BaseMessage {
  type: "news";
  data: {
    id: string;
    title: string;
    source: string;
    published_at: string;
    symbols: string[];
    sentiment: "positive" | "negative" | "neutral";
    sentiment_score: number;
    relevance_score: number;
    summary: string;
  };
}

export interface AlertMessage extends BaseMessage {
  type: "alert";
  data: {
    alert_id: string;
    symbol: string;
    alert_type: string;
    message: string;
    current_price: number;
    trigger_value: number;
    note?: string;
  };
}

export interface AISignalMessage extends BaseMessage {
  type: "ai_signal";
  data: {
    symbol: string;
    signal_type: string;
    severity: "low" | "medium" | "high";
    title: string;
    summary: string;
    previous_sentiment: number;
    current_sentiment: number;
    related_news_count: number;
    stoa_score_change: number;
  };
}

export interface SystemMessage extends BaseMessage {
  type: "system";
  data: {
    action: string;
    channels?: string[];
    request_id?: string;
    code?: string;
    message?: string;
    client_timestamp?: number;
    server_timestamp?: number;
  };
}

export type WebSocketMessage =
  | QuoteMessage
  | TradeMessage
  | NewsMessage
  | AlertMessage
  | AISignalMessage
  | SystemMessage;

// Client -> Server message types
export interface SubscribeAction {
  action: "subscribe";
  channels: string[];
  request_id?: string;
}

export interface UnsubscribeAction {
  action: "unsubscribe";
  channels: string[];
  request_id?: string;
}

export interface AuthenticateAction {
  action: "authenticate";
  token: string;
}

export interface PingAction {
  action: "ping";
  timestamp: number;
}

export type ClientAction =
  | SubscribeAction
  | UnsubscribeAction
  | AuthenticateAction
  | PingAction;

export function parseMessage(raw: string): WebSocketMessage | null {
  try {
    const parsed = JSON.parse(raw);
    if (parsed.type && parsed.channel) {
      return parsed as WebSocketMessage;
    }
    return null;
  } catch {
    return null;
  }
}

export function serializeMessage(data: object): string {
  return JSON.stringify(data);
}
