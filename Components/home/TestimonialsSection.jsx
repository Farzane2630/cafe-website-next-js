import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RatingStars from "@/Components/ui/RatingStars";
import SmartImage from "@/Components/ui/SmartImage";
import { useLanguage } from "@/context/LanguageContext";
import { localizeComment } from "@/lib/localize";

export default function TestimonialsSection({ comments }) {
  const { locale, dict } = useLanguage();
  const h = dict.home;
  const featured = comments.slice(0, 3).map((item) => localizeComment(item, locale));

  return (
    <section className="mx-auto max-w-6xl px-5 pt-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-accent">{h.reviewsEyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {h.reviewsTitle}
          </h2>
          <div className="mt-3 flex items-center gap-2.5 text-sm text-ink-secondary">
            <RatingStars rating={4.9} />
            <span className="tabular-nums">{h.reviewsSummary}</span>
          </div>
        </div>

        <Link
          href="/testimonial"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent whitespace-nowrap shrink-0"
        >
          <span>{h.allReviews}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border-subtle pt-10 md:grid-cols-3 md:gap-10">
        {featured.map((item) => (
          <figure key={item.id} className="flex flex-col justify-between">
            <div>
              <span
                className="block font-serif text-4xl leading-none text-accent/55"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {item.body}
              </blockquote>
            </div>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-border-subtle pt-4">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-surface">
                <SmartImage src={item.profile} alt={item.userName} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  {item.userName}
                </p>
                <p className="truncate text-xs text-ink-muted">
                  {item.role} · {item.location}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
