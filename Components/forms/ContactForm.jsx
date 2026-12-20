import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactForm() {
  const { showToast } = useToast();
  const { dict } = useLanguage();
  const f = dict.forms;
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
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
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(f.genericError);
      setSent(true);
      reset();
      showToast(dict.toasts.msgSent);
    } catch (err) {
      setErrorMsg(err.message || f.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-xl border border-border-subtle bg-surface-elevated p-6 sm:p-8">
      <h2 className="font-serif text-2xl font-semibold text-ink">
        {f.contactTitle}
      </h2>
      <p className="mt-1.5 text-sm text-ink-secondary">{f.contactSubtitle}</p>

      {sent && (
        <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-border-subtle bg-surface px-4 py-3 text-sm text-ink">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>{f.contactSuccess}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
              {f.yourName}
            </label>
            <input
              id="contact-name"
              type="text"
              {...register("name", { required: f.nameRequired })}
              className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink focus:border-accent"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-700" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
              {f.emailAddress}
            </label>
            <input
              id="contact-email"
              type="email"
              dir="ltr"
              {...register("email", {
                required: f.emailRequired,
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: f.emailInvalid,
                },
              })}
              className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-start text-ink focus:border-accent"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-ink">
            {f.subject}
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder={f.subjectPlaceholder}
            {...register("subject")}
            className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
            {f.message}
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder={f.messagePlaceholder}
            {...register("message", { required: f.messageRequired })}
            className="mt-1.5 w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.message.message}
            </p>
          )}
        </div>

        {errorMsg && (
          <p className="text-sm text-red-700" role="alert">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 items-center justify-center rounded-lg bg-espresso px-7 text-sm font-medium text-white transition-colors hover:bg-espresso-soft disabled:opacity-60"
        >
          {submitting ? f.sending : f.sendMessage}
        </button>
      </form>
    </div>
  );
}
