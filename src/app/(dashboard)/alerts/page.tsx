"use client";

import { useState, useEffect } from "react";
import {
  Bell,
  Plus,
  Trash2,
  Edit,
  Clock,
  TrendingUp,
  TrendingDown,
  Activity,
  Zap,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { getAlerts, deleteAlert } from "@/lib/api/alerts";
import type { Alert } from "@/types/alert";

const alertTypeLabels: Record<string, string> = {
  price_above: "Price Above",
  price_below: "Price Below",
  percent_change: "% Change",
  volume_spike: "Volume Spike",
  ai_signal: "AI Signal",
  earnings_event: "Earnings",
};

const alertTypeIcons: Record<string, typeof TrendingUp> = {
  price_above: TrendingUp,
  price_below: TrendingDown,
  volume_spike: Activity,
  ai_signal: Zap,
};

function formatCondition(alert: Alert): string {
  switch (alert.type) {
    case "price_above":
      return `Price >= $${alert.condition.value}`;
    case "price_below":
      return `Price <= $${alert.condition.value}`;
    case "volume_spike":
      return `Volume >= ${alert.condition.multiplier}x ${alert.condition.baseline}`;
    default:
      return alert.type;
  }
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const data = await getAlerts();
        if (data) setAlerts(data);
      } catch (e) {
        console.error("Failed to fetch alerts", e);
      } finally {
        setLoading(false);
      }
    }
    if (session) fetchAlerts();
    else setLoading(false);
  }, [session]);

  const handleDelete = async (id: string) => {
    try {
      await deleteAlert(id);
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    } catch (e) {
      console.error("Failed to delete alert", e);
    }
  };

  const toggleStatus = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "active" ? "paused" : "active" }
          : a
      )
    );
  };

  if (loading) {
    return (
      <div className="p-4 lg:p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C5CE7]/10 border border-[#6C5CE7]/20">
            <Bell className="h-5 w-5 text-accent-foreground" />
          </div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Alerts</h1>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-5 animate-pulse"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-surface-elevated" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 w-48 rounded bg-surface-elevated" />
                  <div className="h-3 w-32 rounded bg-surface-elevated" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Title */}
      <div
        className="flex items-center justify-between opacity-0"
        style={{ animation: "fadeSlideUp 0.5s ease-out forwards" }}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C5CE7]/10 border border-[#6C5CE7]/20">
            <Bell className="h-5 w-5 text-accent-foreground" />
          </div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Alerts</h1>
        </div>

        {/* Create Alert Button */}
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] hover:shadow-[0_0_20px_rgba(108,92,231,0.3)] transition-all duration-300">
          <Plus className="h-4 w-4" />
          Create Alert
        </button>
      </div>

      {/* Alert List */}
      {alerts.length > 0 ? (
        <div className="space-y-3">
          {alerts.map((alert, i) => {
            const isActive = alert.status === "active";
            const isTriggered = alert.status === "triggered";
            const isPaused = alert.status === "paused";
            const TypeIcon = alertTypeIcons[alert.type] || Bell;

            return (
              <div
                key={alert.id}
                className={`bg-surface backdrop-blur-xl border rounded-2xl shadow-[inset_0_1px_0_var(--glass-inset)] p-5 transition-all duration-300 opacity-0 ${
                  isActive
                    ? "border-primary/15 shadow-[inset_0_1px_0_var(--glass-inset),0_0_20px_rgba(108,92,231,0.06)]"
                    : isTriggered
                      ? "border-gain/15"
                      : "border-border"
                }`}
                style={{ animation: `fadeSlideUp 0.5s ease-out ${100 + i * 100}ms forwards` }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {/* Type Icon */}
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                      alert.type === "price_above"
                        ? "bg-gain/10 border border-gain/20"
                        : alert.type === "price_below"
                          ? "bg-loss/10 border border-loss/20"
                          : alert.type === "volume_spike"
                            ? "bg-warning/10 border border-warning/20"
                            : "bg-primary/10 border border-primary/20"
                    }`}>
                      <TypeIcon className={`h-4 w-4 ${
                        alert.type === "price_above"
                          ? "text-gain"
                          : alert.type === "price_below"
                            ? "text-loss"
                            : alert.type === "volume_spike"
                              ? "text-warning"
                              : "text-accent-foreground"
                      }`} />
                    </div>

                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        {/* Symbol Badge */}
                        <span className="font-mono font-semibold text-sm text-text-primary px-2.5 py-0.5 rounded-lg bg-surface-elevated border border-border">
                          {alert.symbol}
                        </span>

                        {/* Type Label */}
                        <span className="text-xs text-text-secondary font-medium px-2 py-0.5 rounded-md bg-surface border border-border">
                          {alertTypeLabels[alert.type] || alert.type}
                        </span>

                        {/* Status */}
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                          isActive
                            ? "bg-gain/10 text-gain border border-gain/20"
                            : isTriggered
                              ? "bg-warning/10 text-warning border border-warning/20"
                              : "bg-surface text-text-secondary border border-border"
                        }`}>
                          {alert.status}
                        </span>
                      </div>

                      <p className="text-sm text-text-secondary mt-1.5 font-mono">
                        {formatCondition(alert)}
                        {alert.note && (
                          <span className="text-text-tertiary ml-2 font-sans italic">-- {alert.note}</span>
                        )}
                      </p>

                      {/* Triggered timestamp */}
                      {alert.triggered_at && (
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <Clock className="h-3 w-3 text-warning" />
                          <span className="text-xs text-warning">
                            Triggered {alert.trigger_count}x -- last {new Date(alert.triggered_at).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Toggle */}
                    <button
                      onClick={() => toggleStatus(alert.id)}
                      className={`relative w-10 h-5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-primary shadow-[0_0_10px_rgba(108,92,231,0.3)]"
                          : "bg-surface-elevated"
                      }`}
                    >
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-300 ${
                        isActive ? "left-5.5" : "left-0.5"
                      }`} />
                    </button>

                    <button className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors">
                      <Edit className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => handleDelete(alert.id)}
                      className="p-2 rounded-lg text-text-secondary hover:text-loss hover:bg-loss/10 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div
          className="glass-card rounded-2xl p-16 text-center opacity-0"
          style={{ animation: "fadeSlideUp 0.5s ease-out 100ms forwards" }}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface border border-border mx-auto mb-5">
            <Bell className="h-8 w-8 text-text-secondary" />
          </div>
          <h3 className="font-display font-semibold text-text-primary text-lg">No alerts yet</h3>
          <p className="text-sm text-text-secondary mt-2 max-w-sm mx-auto">
            Create your first alert to get notified about price movements, volume spikes, and AI signals.
          </p>
          <button className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] hover:shadow-[0_0_20px_rgba(108,92,231,0.3)] transition-all duration-300 mx-auto">
            <Plus className="h-4 w-4" />
            Create Alert
          </button>
        </div>
      )}
    </div>
  );
}
