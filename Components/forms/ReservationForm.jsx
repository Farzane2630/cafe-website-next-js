import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Calendar, CheckCircle2, Clock, Trash2, Users } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatNumber } from "@/lib/format";

export default function ReservationForm() {
  const { savedReservations, addReservationRecord, cancelReservationRecord, hydrated } =
    useCart();
  const { showToast } = useToast();
  const { dict, locale } = useLanguage();
  const f = dict.forms;

  const [submitting, setSubmitting] = useState(false);
  const [latestBooking, setLatestBooking] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const todayStr = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: todayStr,
      time: "10:00",
      person: "2",
      seating: f.seatingOptions[0],
    },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(f.genericError);
      const saved = await res.json();
      const record = {
        id: saved.id || Date.now(),
        name: data.name,
        emailOrPhone: data.emailOrPhone,
        date: data.date,
        time: data.time,
        person: data.person,
        seating: data.seating,
        notes: data.notes || "",
      };
      addReservationRecord(record);
      setLatestBooking(record);
      reset({
        name: "",
        emailOrPhone: "",
        date: todayStr,
        time: "10:00",
        person: "2",
        seating: f.seatingOptions[0],
        notes: "",
      });
      showToast(dict.toasts.resConfirmed(formatNumber(record.person, locale), record.date));
    } catch (err) {
      setErrorMsg(err.message || f.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-border-subtle bg-surface-elevated p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-ink">{f.resTitle}</h2>
        <p className="mt-1.5 text-sm text-ink-secondary">{f.resSubtitle}</p>

        {latestBooking && (
          <div className="mt-6 rounded-lg border border-border-subtle bg-surface p-4 text-sm">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-ink">
                  {f.resConfirmed(latestBooking.name)}
                </p>
                <p className="mt-1 text-ink-secondary tabular-nums">
                  {latestBooking.date} · {latestBooking.time} ·{" "}
                  {f.partyOf(formatNumber(latestBooking.person, locale))} ·{" "}
                  {latestBooking.seating}
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="res-name" className="block text-sm font-medium text-ink">
                {f.fullName}
              </label>
              <input
                id="res-name"
                type="text"
                {...register("name", { required: f.nameRequired })}
                className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="res-contact"
                className="block text-sm font-medium text-ink"
              >
                {f.emailOrPhone}
              </label>
              <input
                id="res-contact"
                type="text"
                dir="ltr"
                {...register("emailOrPhone", { required: f.contactRequired })}
                className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-start text-ink placeholder:text-ink-muted/70 focus:border-accent"
              />
              {errors.emailOrPhone && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.emailOrPhone.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="res-date" className="block text-sm font-medium text-ink">
                {f.date}
              </label>
              <input
                id="res-date"
                type="date"
                min={todayStr}
                {...register("date", { required: f.dateRequired })}
                className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink tabular-nums focus:border-accent"
              />
              {errors.date && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.date.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="res-time" className="block text-sm font-medium text-ink">
                {f.time}
              </label>
              <input
                id="res-time"
                type="time"
                {...register("time", { required: f.timeRequired })}
                className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink tabular-nums focus:border-accent"
              />
              {errors.time && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.time.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="res-person"
                className="block text-sm font-medium text-ink"
              >
                {f.guests}
              </label>
              <select
                id="res-person"
                {...register("person")}
                className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink tabular-nums focus:border-accent"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={String(n)}>
                    {f.guestOption(formatNumber(n, locale))}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="res-seating"
              className="block text-sm font-medium text-ink"
            >
              {f.seating}
            </label>
            <select
              id="res-seating"
              {...register("seating")}
              className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink focus:border-accent"
            >
              {f.seatingOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="res-notes" className="block text-sm font-medium text-ink">
              {f.notes}{" "}
              <span className="font-normal text-ink-muted">{f.optional}</span>
            </label>
            <textarea
              id="res-notes"
              rows={3}
              placeholder={f.notesPlaceholder}
              {...register("notes")}
              className="mt-1.5 w-full rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
            />
          </div>

          {errorMsg && (
            <p className="text-sm text-red-700" role="alert">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-espresso px-6 text-sm font-medium text-white transition-colors hover:bg-espresso-soft disabled:opacity-60 sm:w-auto"
          >
            {submitting ? f.confirmingRes : f.confirmRes}
          </button>
        </form>
      </div>

      {hydrated && savedReservations.length > 0 && (
        <div className="rounded-xl border border-border-subtle bg-surface/50 p-6">
          <h3 className="font-serif text-lg font-semibold text-ink">
            {f.upcomingBookings}
          </h3>
          <ul className="mt-4 divide-y divide-border-subtle">
            {savedReservations.map((booking) => (
              <li
                key={booking.id}
                className="flex flex-col justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">{booking.name}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      {booking.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      {booking.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      {f.partyOf(formatNumber(booking.person, locale))}
                    </span>
                    <span>{booking.seating}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => cancelReservationRecord(booking.id)}
                  className="inline-flex items-center gap-1.5 self-start text-xs font-medium text-ink-muted transition-colors hover:text-red-700 sm:self-center"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{f.cancel}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
