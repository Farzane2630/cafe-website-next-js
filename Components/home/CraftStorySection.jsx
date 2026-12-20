import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SmartImage from "@/Components/ui/SmartImage";
import { useLanguage } from "@/context/LanguageContext";

export default function CraftStorySection() {
  const { dict } = useLanguage();
  const h = dict.home;

  return (
    <section className="border-y border-border-subtle bg-surface/55">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-6">
          <div className="arch-frame relative aspect-[4/3] h-full min-h-[320px] w-full overflow-hidden border border-border-subtle bg-surface lg:aspect-auto">
            <SmartImage
              src="/images/story-pourover.jpg"
              alt={h.craftTitle}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium text-accent">{h.craftEyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {h.craftTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {h.craftBody}
          </p>

          <dl className="mt-8 space-y-5 border-t border-border-subtle pt-7">
            {h.pillars.map((item) => (
              <div key={item.num} className="flex gap-4">
                <span className="mt-0.5 text-xs font-semibold text-accent tabular-nums">
                  {item.num}.
                </span>
                <div>
                  <dt className="text-sm font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {item.body}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/about"
              className="group inline-flex h-11 items-center gap-2 rounded-lg bg-espresso px-5 text-sm font-medium text-white transition-colors hover:bg-espresso-soft whitespace-nowrap shrink-0"
            >
              <span>{h.readStory}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/service"
              className="text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent whitespace-nowrap shrink-0"
            >
              {h.workshopsLink}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
