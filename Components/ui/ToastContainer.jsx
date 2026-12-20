import React from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/format";

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-5 end-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm shadow-lg transition-all duration-200",
            toast.variant === "error"
              ? "border-red-300 bg-red-50 text-red-900"
              : "border-espresso-border bg-espresso text-white"
          )}
        >
          <div className="flex items-center gap-2.5">
            {toast.variant === "neutral" || toast.variant === "error" ? (
              <Info className="h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
            ) : (
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-accent-light"
                aria-hidden="true"
              />
            )}
            <span className="leading-snug">{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            className="rounded p-1 text-white/70 transition-colors hover:text-white"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
