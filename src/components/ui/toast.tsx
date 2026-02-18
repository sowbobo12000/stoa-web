"use client";

import { useState, useCallback, createContext, useContext, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (type: ToastType, message: string, duration?: number) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType>({
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (type: ToastType, message: string, duration: number = 5000) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, type, message, duration }]);

      if (duration > 0) {
        setTimeout(() => removeToast(id), duration);
      }
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
}

function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-3">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

const toastIcons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
};

const toastAccentColors = {
  success: "#00F0FF",
  error: "#FF3B7A",
  info: "#6C5CE7",
};

const toastIconColors = {
  success: "text-gain",
  error: "text-destructive",
  info: "text-primary",
};

function ToastItem({
  toast,
  onClose,
}: {
  toast: Toast;
  onClose: () => void;
}) {
  const Icon = toastIcons[toast.type];
  const accentColor = toastAccentColors[toast.type];

  return (
    <div
      className={cn(
        "flex items-center gap-3 min-w-[340px] max-w-[420px]",
        "rounded-xl px-4 py-3",
        "bg-surface backdrop-blur-2xl",
        "border border-border",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_16px_40px_rgba(0,0,0,0.4)]",
        "animate-[slide-in-right_0.3s_ease-out]"
      )}
      style={{
        borderLeftWidth: "3px",
        borderLeftColor: accentColor,
      }}
    >
      <Icon className={cn("h-5 w-5 shrink-0", toastIconColors[toast.type])} />
      <p className="text-sm text-text-primary flex-1">{toast.message}</p>
      <button
        onClick={onClose}
        className="shrink-0 text-text-tertiary hover:text-text-primary transition-colors duration-200"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
