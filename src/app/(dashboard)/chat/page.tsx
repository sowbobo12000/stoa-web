"use client";

import { useState, useRef, useEffect } from "react";
import {
  Brain,
  Send,
  Sparkles,
  TrendingUp,
  BarChart3,
  Newspaper,
  RotateCcw,
} from "lucide-react";
import { apiClient } from "@/lib/api/client";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  { icon: TrendingUp, text: "What are the top performing tech stocks this week?" },
  { icon: BarChart3, text: "Analyze AAPL options flow for unusual activity" },
  { icon: Newspaper, text: "Summarize today's market-moving news" },
  { icon: Sparkles, text: "What's the AI sentiment on NVDA earnings?" },
];

const initialMessages: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello! I'm Stoa AI, your intelligent market analyst. I can help you with stock analysis, options strategies, market news, portfolio insights, and more. What would you like to explore today?",
    timestamp: new Date(),
  },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await apiClient.post<{data: {id: string; role: string; content: string; timestamp: string}}>("/ai/chat", {
        message: userMsg.content,
      });

      const aiMsg: Message = {
        id: response.data.id || (Date.now() + 1).toString(),
        role: "assistant",
        content: response.data.content,
        timestamp: new Date(response.data.timestamp || Date.now()),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (e) {
      // Fallback to simulated response if API fails
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getSimulatedResponse(userMsg.content),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (text: string) => {
    setInput(text);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleReset = () => {
    setMessages(initialMessages);
    setInput("");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 lg:px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary/15">
            <Brain className="h-5 w-5 text-accent-foreground" />
          </div>
          <div>
            <h1 className="font-display font-semibold text-text-primary text-lg">Stoa AI</h1>
            <p className="text-[11px] text-text-tertiary">Powered by advanced market intelligence</p>
          </div>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs text-text-secondary hover:text-text-secondary hover:bg-surface-elevated transition-all"
        >
          <RotateCcw className="h-3 w-3" />
          New Chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 lg:px-6 py-6 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`
                max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3
                ${
                  msg.role === "user"
                    ? "bg-primary/20 border border-primary/20 text-text-primary"
                    : "bg-surface border border-border text-text-secondary"
                }
              `}
            >
              {msg.role === "assistant" && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-md bg-primary/20 flex items-center justify-center">
                    <Brain className="h-3 w-3 text-accent-foreground" />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-accent-foreground font-semibold">
                    Stoa AI
                  </span>
                </div>
              )}
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              <p className="text-[10px] text-text-tertiary mt-2 text-right">
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-surface border border-border rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 rounded-md bg-primary/20 flex items-center justify-center">
                  <Brain className="h-3 w-3 text-accent-foreground" />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-accent-foreground font-semibold">
                  Stoa AI
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-accent-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-accent-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-accent-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested questions (show when only welcome message) */}
      {messages.length <= 1 && (
        <div className="px-4 lg:px-6 pb-4">
          <p className="text-[11px] uppercase tracking-wider text-text-tertiary mb-3">Suggested</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {suggestedQuestions.map((q) => {
              const Icon = q.icon;
              return (
                <button
                  key={q.text}
                  onClick={() => handleSuggestionClick(q.text)}
                  className="flex items-start gap-3 p-3 rounded-xl bg-surface border border-border text-left text-sm text-text-secondary hover:text-text-secondary hover:bg-surface-elevated hover:border-border transition-all duration-200"
                >
                  <Icon className="h-4 w-4 text-accent-foreground shrink-0 mt-0.5" />
                  <span className="text-xs leading-relaxed">{q.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Input area */}
      <div className="border-t border-border px-4 lg:px-6 py-4">
        <div className="relative flex items-end gap-3 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about stocks, options, market trends..."
              rows={1}
              className="w-full resize-none rounded-xl bg-surface border border-border px-4 py-3 pr-12 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary/30 focus:shadow-[0_0_20px_rgba(108,92,231,0.08)] transition-all"
              style={{ maxHeight: "120px" }}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`
              flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-200 shrink-0
              ${
                input.trim() && !isTyping
                  ? "bg-primary text-white hover:shadow-[0_0_20px_rgba(108,92,231,0.3)] hover:scale-105"
                  : "bg-surface-elevated text-text-tertiary cursor-not-allowed"
              }
            `}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[10px] text-text-tertiary text-center mt-2">
          Stoa AI provides analysis, not financial advice. Always do your own research.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Simulated responses
// ---------------------------------------------------------------------------

function getSimulatedResponse(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("aapl") || q.includes("apple")) {
    return `**AAPL - Apple Inc.** | $224.87 (+1.54%)

**Technical Analysis:**
• RSI (14): 62.3 — Moderately bullish, not yet overbought
• MACD: Bullish crossover confirmed 3 days ago
• Support: $218.50 | Resistance: $229.40

**AI Sentiment Score: 78/100** (Bullish)

Key catalysts: Strong iPhone 16 Pro demand, Services revenue acceleration, and upcoming AI feature rollout in iOS 19. TSMC reported record January revenue, positive signal for Apple's chip demand.

**Options Flow:** Unusual call activity at $230 strike, March expiry. Put/call ratio: 0.62 (bullish skew).

Would you like me to dive deeper into the options analysis or chart patterns?`;
  }

  if (q.includes("nvda") || q.includes("nvidia")) {
    return `**NVDA - NVIDIA Corp.** | $742.15 (+1.69%)

**AI Sentiment Score: 85/100** (Strong Buy)

**Key Insights:**
• Data center revenue expected to grow 40%+ YoY
• H200 chip demand outpacing supply by 3:1
• Cloud hyperscaler CapEx guidance all pointing to increased AI infrastructure spend

**Technical:** Trading above all major moving averages. Fibonacci extension target at $800. Volume trending 20% above 50-day average.

**Risk Factors:** Potential China export restrictions, valuation premium at 35x forward P/E.`;
  }

  if (q.includes("news") || q.includes("market")) {
    return `**Today's Market Summary — Feb 17, 2026**

**Major Indices:**
• S&P 500: 5,892.34 (+1.21%)
• NASDAQ: 18,945.67 (+1.54%)
• DOW: 42,567.89 (+0.87%)

**Top Stories:**
1. **Fed Minutes** — January meeting minutes suggest rate cuts likely in Q2, boosting risk sentiment
2. **TSMC Revenue** — Record January revenue beat expectations, positive for semiconductor sector
3. **Retail Sales** — Beat estimates at +0.8% MoM, supporting soft-landing narrative
4. **Oil Prices** — WTI crude fell 2.3% on higher-than-expected inventories

**Sector Performance:** Tech (+1.8%) leading, Energy (-0.9%) lagging.

Want me to analyze any specific stock or sector in detail?`;
  }

  if (q.includes("option") || q.includes("flow")) {
    return `**Options Flow Analysis — Unusual Activity**

**Top Unusual Options Activity Today:**

| Stock | Type | Strike | Expiry | Volume | OI | Premium |
|-------|------|--------|--------|--------|----|---------|
| TSLA  | Call | $280   | Mar 21 | 15.2K  | 3.1K | $4.2M |
| AAPL  | Call | $230   | Mar 21 | 12.8K  | 5.4K | $2.8M |
| AMD   | Put  | $140   | Feb 28 | 8.9K   | 1.2K | $1.5M |
| NVDA  | Call | $800   | Apr 18 | 7.2K   | 2.8K | $5.1M |

**Key Takeaway:** Strong bullish sentiment in mega-cap tech. TSLA calls suggest traders positioning for a move above $280 by March expiry.

Shall I analyze a specific ticker's options chain?`;
  }

  return `Great question! Let me analyze that for you.

Based on current market data and AI analysis:

**Market Context:**
The broader market is showing strength with the S&P 500 near all-time highs. Tech continues to lead, driven by AI infrastructure spending and strong earnings.

**Key Observations:**
• Volatility (VIX) at 15.23 suggests low fear — favorable for risk assets
• Breadth improving — advancing stocks outpacing declining 3:1
• Bond yields stable, supporting equity valuations

I can provide more specific analysis on any stock, sector, or strategy. What would you like to explore?`;
}
