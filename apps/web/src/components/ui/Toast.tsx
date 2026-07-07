"use client";

import { useToastStore } from "@/hooks/useToast";

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const dismissToast = useToastStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm"
      aria-live="polite"
      aria-label="通知"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg
            bg-green-600 text-white text-sm font-medium
            ${toast.exiting ? "animate-slide-out" : "animate-slide-in"}
          `}
          role="status"
        >
          <span className="text-lg shrink-0">✓</span>
          <span className="flex-1">{toast.message}</span>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-white/70 hover:text-white shrink-0 text-lg leading-none"
            aria-label="關閉通知"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
