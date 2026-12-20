import React from "react";
import Link from "next/link";
import { SITE_INFO } from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import { formatNumber } from "@/lib/format";
import NewsletterForm from "@/Components/forms/NewsletterForm";

export default function Footer() {
  const { dict, locale } = useLanguage();
  const f = dict.footer;

  return (
    <footer className="mt-20 border-t border-espresso-border bg-espresso text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              dir="ltr"
              className="brand-wordmark text-2xl font-semibold text-white"
            >
              Roast &amp; Ritual
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              {f.tagline} {f.subTagline}
            </p>
            <p className="mt-5 text-sm text-white/75">{f.address}</p>
            <p className="mt-1 text-sm text-white/75 tabular-nums" dir="ltr">
              <span className="block text-start">{f.phone}</span>
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-accent-light">
              {f.explore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/menu" className="text-white/75 transition-colors hover:text-white">
                  {dict.menu.pageTitle}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/75 transition-colors hover:text-white">
                  {dict.nav.story}
                </Link>
              </li>
              <li>
                <Link href="/service" className="text-white/75 transition-colors hover:text-white">
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="text-white/75 transition-colors hover:text-white">
                  {dict.nav.reserve}
                </Link>
              </li>
              <li>
                <Link href="/testimonial" className="text-white/75 transition-colors hover:text-white">
                  {dict.nav.reviews}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/75 transition-colors hover:text-white">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-accent-light">
              {f.hours}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {f.hoursList.map((entry) => (
                <li key={entry.days}>
                  <p className="font-medium text-white">{entry.days}</p>
                  <p className="text-white/75 tabular-nums">{entry.time}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/75">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                {SITE_INFO.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-accent-light">
              {f.newsletterTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              {f.newsletterBody}
            </p>
            <div className="mt-4">
              <NewsletterForm variant="dark" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-espresso-border pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {formatNumber(new Date().getFullYear(), locale)} {dict.brand}.{" "}
            {f.rights}
          </p>
          <p>{f.locationBadge}</p>
        </div>
      </div>
    </footer>
  );
}
