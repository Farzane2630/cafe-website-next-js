import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/Components/layout/PageHeader";
import SmartImage from "@/Components/ui/SmartImage";
import RoasterStamp from "@/Components/ui/RoasterStamp";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { dict } = useLanguage();
  const a = dict.pages.about;

  return (
    <>
      <SeoHead title={a.title} description={a.subtitle} />
      <PageHeader
        title={a.title}
        breadcrumb={a.breadcrumb}
        subtitle={a.subtitle}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-6">
            <div className="arch-frame relative aspect-[4/3] h-full min-h-[320px] w-full overflow-hidden border border-border-subtle bg-surface lg:aspect-auto">
              <SmartImage
                src="/images/hero-cafe.jpg"
                alt={dict.brand}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute -bottom-5 -end-5 hidden rounded-full bg-canvas/95 p-1.5 shadow-md ring-1 ring-border-subtle sm:block">
              <RoasterStamp
                label={dict.stampLabel}
                center={dict.stampCenter}
                className="h-24 w-24"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-accent">{a.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink">
              {a.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {a.p1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {a.p2}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/menu"
                className="group inline-flex h-11 items-center gap-2 rounded-lg bg-espresso px-5 text-sm font-medium text-white transition-colors hover:bg-espresso-soft"
              >
                <span>{dict.home.exploreMenu}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/reservation"
                className="inline-flex h-11 items-center rounded-lg border border-border-strong px-5 text-sm font-medium text-ink transition-colors hover:bg-surface"
              >
                {a.visitUs}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-border-subtle pt-14">
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {a.milestonesTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 md:grid-cols-3 md:gap-10">
            {a.milestones.map((item) => (
              <div key={item.year}>
                <p className="text-sm font-semibold text-accent tabular-nums">
                  {item.year}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
