import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function PageHeader({ title, subtitle, breadcrumb }) {
  const { locale } = useLanguage();
  const homeLabel = locale === "fa" ? "خانه" : "Home";

  return (
    <section className="border-b border-border-subtle bg-surface/65">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-ink-muted">
          <Link href="/" className="transition-colors hover:text-ink">
            {homeLabel}
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-ink-secondary">{breadcrumb || title}</span>
        </nav>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
