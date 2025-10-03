"use client";
import React, { createContext, useContext, useMemo, useState } from "react";

type ToastVariant = "info" | "success" | "warning" | "error";
type ToastItem = { id: number; message: string; variant: ToastVariant; duration: number };

type ToastContextType = {
  push: (message: string, variant?: ToastVariant, durationMs?: number) => void;
  info: (m: string, d?: number) => void;
  success: (m: string, d?: number) => void;
  warning: (m: string, d?: number) => void;
  error: (m: string, d?: number) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const push = (message: string, variant: ToastVariant = "info", duration = 2200) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, variant, duration }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), duration);
  };

  const api = useMemo(
    () => ({
      push,
      info: (m: string, d?: number) => push(m, "info", d),
      success: (m: string, d?: number) => push(m, "success", d),
      warning: (m: string, d?: number) => push(m, "warning", d),
      error: (m: string, d?: number) => push(m, "error", d),
    }),
    []
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast toast-top toast-end z-[9999]">
        {toasts.map((t) => (
          <div key={t.id} className={`alert ${variantClass(t.variant)}`}>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function variantClass(v: ToastVariant) {
  switch (v) {
    case "success":
      return "alert-success";
    case "warning":
      return "alert-warning";
    case "error":
      return "alert-error";
    default:
      return "alert-info";
  }
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast debe usarse dentro de <ToastProvider>");
  return ctx;
}
