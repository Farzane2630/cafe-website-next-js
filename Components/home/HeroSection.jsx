import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SmartImage from "@/Components/ui/SmartImage";
import RoasterStamp from "@/Components/ui/RoasterStamp";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { dict, isRTL } = useLanguage();
  const h = dict.home;

  return (
    <section>
      <div className="relative overflow-hidden bg-espresso">
        <div className="relative min-h-[540px] w-full sm:min-h-[600px] lg:min-h-[660px]">
          <SmartImage
            src="/images/hero-cafe.jpg"
            alt={dict.brand}
            priority
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-espresso/92 via-espresso/55 to-espresso/28"
            aria-hidden="true"
          />
          <div className="relative mx-auto flex min-h-[540px] max-w-6xl items-end justify-between gap-8 px-5 py-16 sm:min-h-[600px] sm:px-6 sm:py-20 lg:min-h-[660px] lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3 text-xs font-medium text-accent-light">
                <span
                  className="inline-block h-px w-8 bg-accent-light/80"
                  aria-hidden="true"
                />
                <span>{h.eyebrow}</span>
              </div>

              <h1 className="font-serif text-[clamp(2.6rem,5.2vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-white">
                {h.heroTitle}{" "}
                <span className="block text-accent-light sm:inline lg:block">
                  <em className={isRTL ? "not-italic" : "italic font-normal"}>
                    {h.heroTitleItalic}
                  </em>
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {h.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/menu"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-lg bg-accent-light px-6 text-sm font-semibold text-espresso transition-colors hover:bg-white whitespace-nowrap shrink-0"
                >
                  <span>{h.exploreMenu}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/reservation"
                  className="inline-flex h-12 items-center rounded-lg border border-white/35 bg-espresso/35 px-6 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-espresso/55 whitespace-nowrap shrink-0"
                >
                  {h.reserveTable}
                </Link>
              </div>
            </div>

            <div className="pointer-events-none hidden shrink-0 pb-1 md:block">
              <RoasterStamp
                label={dict.stampLabel}
                center={dict.stampCenter}
                className="h-28 w-28 text-accent-light/85"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-border-subtle bg-surface/65">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border-subtle px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:rtl:divide-x-reverse lg:px-8">
          {h.highlights.map((item) => (
            <div
              key={item.label}
              className="py-5 sm:py-6 lg:px-6 lg:first:ps-0 lg:last:pe-0"
            >
              <p className="text-xs text-ink-muted">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-ink tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
