import Link from "next/link";
import PageHeader from "@/Components/layout/PageHeader";
import RatingStars from "@/Components/ui/RatingStars";
import SmartImage from "@/Components/ui/SmartImage";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";
import { localizeComment, localizeProduct } from "@/lib/localize";
import { comments, menu } from "@/data/catalog";

export default function TestimonialPage({ reviews, products }) {
  const { dict, locale } = useLanguage();
  const r = dict.pages.reviews;

  const productMap = Object.fromEntries(
    products.map((item) => [item.id, localizeProduct(item, locale).title])
  );

  return (
    <>
      <SeoHead title={r.title} description={r.subtitle} />
      <PageHeader
        title={r.title}
        breadcrumb={r.breadcrumb}
        subtitle={r.subtitle}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
          <div className="flex items-center gap-3">
            <RatingStars rating={4.9} size="md" />
            <span className="text-sm text-ink-secondary tabular-nums">
              {dict.home.reviewsSummary}
            </span>
          </div>
          <Link
            href="/menu"
            className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            {r.browseFeatured}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {reviews.map((raw) => {
            const review = localizeComment(raw, locale);
            return (
              <figure
                key={raw.id}
                className="flex flex-col justify-between border-b border-border-subtle pb-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <RatingStars rating={raw.rating || 5} />
                    <span className="text-xs text-ink-muted">{review.date}</span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    &ldquo;{review.body}&rdquo;
                  </blockquote>
                  {productMap[raw.productID] && (
                    <p className="mt-4 text-xs text-ink-muted">
                      {r.orderedLabel}{" "}
                      <Link
                        href={`/product/${raw.productID}`}
                        className="font-medium text-ink underline decoration-border-strong underline-offset-2 hover:text-accent"
                      >
                        {productMap[raw.productID]}
                      </Link>
                    </p>
                  )}
                </div>

                <figcaption className="mt-6 flex items-center gap-3 pt-4">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-surface">
                    <SmartImage src={raw.profile} alt={review.userName} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {review.userName}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {review.role} · {review.location}
                    </p>
                  </div>
                </figcaption>
              </figure>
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
      reviews: comments,
      products: menu,
    },
    revalidate: 60 * 60 * 12,
  };
}
