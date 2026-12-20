import PageHeader from "@/Components/layout/PageHeader";
import ReservationForm from "@/Components/forms/ReservationForm";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";

export default function ReservationPage() {
  const { dict } = useLanguage();
  const r = dict.pages.reserve;
  const f = dict.footer;

  return (
    <>
      <SeoHead title={r.title} description={r.subtitle} />
      <PageHeader
        title={r.title}
        breadcrumb={r.breadcrumb}
        subtitle={r.subtitle}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <ReservationForm />
          </div>

          <aside className="space-y-6 rounded-xl border border-border-subtle bg-surface/60 p-6 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="font-serif text-xl font-semibold text-ink">
                {r.goodToKnow}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {r.holdNote}
              </p>
            </div>

            <div className="border-t border-border-subtle pt-5">
              <h3 className="text-sm font-semibold text-ink">{r.hoursTitle}</h3>
              <ul className="mt-2.5 space-y-2 text-sm text-ink-secondary">
                {f.hoursList.map((entry) => (
                  <li key={entry.days} className="flex justify-between gap-4">
                    <span>{entry.days}</span>
                    <span className="tabular-nums text-ink">{entry.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border-subtle pt-5">
              <h3 className="text-sm font-semibold text-ink">{r.locationTitle}</h3>
              <p className="mt-1.5 text-sm text-ink-secondary">{f.address}</p>
              <p className="mt-1 text-sm text-ink-secondary tabular-nums" dir="ltr">
                <span className="block text-start">{f.phone}</span>
              </p>
            </div>

            <div className="border-t border-border-subtle pt-5">
              <h3 className="text-sm font-semibold text-ink">{r.amenitiesTitle}</h3>
              <p className="mt-1.5 text-sm text-ink-secondary">{r.amenities}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
