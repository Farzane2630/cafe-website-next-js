import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Coffee, Flame } from "lucide-react";
import PageHeader from "@/Components/layout/PageHeader";
import SmartImage from "@/Components/ui/SmartImage";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";
import { localizeService } from "@/lib/localize";
import { services } from "@/data/catalog";

const ICON_MAP = {
  Flame,
  Coffee,
  BookOpen,
  Calendar,
};

export default function ServicePage({ items }) {
  const { dict, locale } = useLanguage();
  const s = dict.pages.services;

  return (
    <>
      <SeoHead title={s.title} description={s.subtitle} />
      <PageHeader
        title={s.title}
        breadcrumb={s.breadcrumb}
        subtitle={s.subtitle}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {items.map((raw) => {
            const service = localizeService(raw, locale);
            const Icon = ICON_MAP[raw.icon] || Coffee;
            return (
              <article
                key={raw.id}
                className="flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated"
              >
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface">
                  <SmartImage
                    src={raw.src}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2.5 text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-medium">{service.summary}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {service.details}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={raw.id === 4 ? "/reservation" : "/contact"}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      <span>{raw.id === 4 ? s.bookTable : s.inquireNow}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      items: services,
    },
    revalidate: 60 * 60 * 12,
  };
}
