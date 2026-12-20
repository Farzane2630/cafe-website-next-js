import Link from "next/link";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";
import { formatNumber } from "@/lib/format";

export default function NotFoundPage() {
  const { dict, locale } = useLanguage();
  const nf = dict.pages.notFound;

  return (
    <>
      <SeoHead title={formatNumber("404", locale)} />
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 py-28 text-center sm:px-6">
        <p className="text-sm font-medium text-accent tabular-nums">
          {formatNumber("404", locale)}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink">
          {nf.title}
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-ink-secondary">
          {nf.body}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-lg bg-espresso px-6 text-sm font-medium text-white transition-colors hover:bg-espresso-soft"
          >
            {nf.backHome}
          </Link>
          <Link
            href="/menu"
            className="inline-flex h-11 items-center rounded-lg border border-border-strong px-6 text-sm font-medium text-ink transition-colors hover:bg-surface"
          >
            {nf.browseMenu}
          </Link>
        </div>
      </section>
    </>
  );
}
