import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { useLanguage } from "@/context/LanguageContext";

export default function NewsletterForm({ variant = "dark" }) {
  const { showToast } = useToast();
  const { dict } = useLanguage();
  const f = dict.forms;
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/newsLetters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(f.genericError);
      setSubmitted(true);
      reset();
      showToast(dict.toasts.subscribed);
    } catch (err) {
      setErrorMsg(err.message || f.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-3 text-sm ${
          variant === "dark"
            ? "border-espresso-border bg-espresso-soft text-white"
            : "border-border-subtle bg-surface text-ink"
        }`}
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
        <span>{f.newsletterSuccess}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
      <div className="flex gap-2">
        <label htmlFor={`newsletter-${variant}`} className="sr-only">
          {f.emailAddress}
        </label>
        <input
          id={`newsletter-${variant}`}
          type="email"
          dir="ltr"
          placeholder={f.newsletterPlaceholder}
          {...register("email", {
            required: f.emailRequired,
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: f.emailInvalid,
            },
          })}
          className={`h-11 min-w-0 flex-1 rounded-lg border px-3.5 text-sm text-start transition-colors focus:border-accent ${
            variant === "dark"
              ? "border-espresso-border bg-espresso-soft text-white placeholder:text-white/45"
              : "border-border-strong bg-surface-elevated text-ink placeholder:text-ink-muted"
          }`}
        />
        <button
          type="submit"
          disabled={submitting}
          className={`inline-flex h-11 items-center gap-1.5 rounded-lg px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 ${
            variant === "dark"
              ? "bg-accent-light text-espresso hover:bg-white"
              : "bg-espresso text-white hover:bg-espresso-soft"
          }`}
        >
          <span>{submitting ? f.joining : f.join}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
      {(errors.email || errorMsg) && (
        <p
          className={`text-xs ${
            variant === "dark" ? "text-amber-300" : "text-red-700"
          }`}
          role="alert"
        >
          {errors.email?.message || errorMsg}
        </p>
      )}
    </form>
  );
}
