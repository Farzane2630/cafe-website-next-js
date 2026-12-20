import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { GRIND_OPTIONS, MILK_OPTIONS, SIZE_OPTIONS } from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  localizeComment,
  localizeOptionLabel,
  localizeProduct,
} from "@/lib/localize";
import { formatNumber, formatPrice, getDiscountedPrice } from "@/lib/format";
import SmartImage from "@/Components/ui/SmartImage";
import RatingStars from "@/Components/ui/RatingStars";
import MenuCard from "@/Components/menu/MenuCard";

export default function ProductDetailView({
  product,
  initialComments,
  relatedProducts,
}) {
  const { addItem, savedIds, toggleSaved, hydrated } = useCart();
  const { showToast } = useToast();
  const { locale, dict } = useLanguage();
  const p = dict.product;
  const item = localizeProduct(product, locale);

  const sizeOptions = SIZE_OPTIONS[product.variantGroup] || SIZE_OPTIONS.drink;
  const [selectedSize, setSelectedSize] = useState(sizeOptions[0]);
  const [selectedMilk, setSelectedMilk] = useState(MILK_OPTIONS[0]);
  const [selectedGrind, setSelectedGrind] = useState(GRIND_OPTIONS[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("notes");
  const [customReviews, setCustomReviews] = useState([]);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewBody, setReviewBody] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const reviews = useMemo(
    () => [
      ...customReviews,
      ...(initialComments || []).map((r) => localizeComment(r, locale)),
    ],
    [customReviews, initialComments, locale]
  );

  const isSaved = hydrated && savedIds.includes(product.id);
  const baseUnitPrice = getDiscountedPrice(product.price, product.off);

  const computedUnitPrice = useMemo(() => {
    const milkDelta = product.hasMilk ? selectedMilk.delta : 0;
    return Number((baseUnitPrice + selectedSize.delta + milkDelta).toFixed(2));
  }, [baseUnitPrice, selectedSize, selectedMilk, product.hasMilk]);

  const handleAddToBag = () => {
    const sizeLabel = localizeOptionLabel("size", selectedSize, locale);
    const extraLabel =
      product.variantGroup === "beans"
        ? localizeOptionLabel("grind", selectedGrind, locale)
        : product.hasMilk
        ? localizeOptionLabel("milk", selectedMilk, locale)
        : "";

    addItem(item, quantity, {
      unitPrice: computedUnitPrice,
      sizeLabel,
      extraLabel,
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewBody.trim()) return;
    const nextReview = {
      id: Date.now(),
      productID: product.id,
      userName: reviewerName.trim(),
      role: p.verifiedGuest,
      location: p.defaultCity,
      rating: reviewRating,
      date: p.justNow,
      profile: "/images/testimonial-1.jpg",
      body: reviewBody.trim(),
    };
    setCustomReviews((prev) => [nextReview, ...prev]);
    setReviewerName("");
    setReviewBody("");
    setReviewRating(5);
    showToast(dict.toasts.reviewSent);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/menu"
        className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        <span>{p.backToMenu}</span>
      </Link>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="arch-frame overflow-hidden border border-border-subtle bg-surface">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <SmartImage
                src={product.img}
                alt={item.title}
                priority
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border-subtle pt-5 text-sm sm:grid-cols-4">
            <div>
              <p className="text-xs text-ink-muted">{p.origin}</p>
              <p className="mt-0.5 font-medium text-ink">{item.origin}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">{p.roast}</p>
              <p className="mt-0.5 font-medium text-ink">{item.roast}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">{p.calories}</p>
              <p className="mt-0.5 font-medium text-ink tabular-nums">
                {product.calories > 0
                  ? `${formatNumber(product.calories, locale)} kcal`
                  : p.zero}
              </p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">{p.caffeine}</p>
              <p className="mt-0.5 font-medium text-ink tabular-nums">
                {product.caffeineMg > 0
                  ? `${formatNumber(product.caffeineMg, locale)} mg`
                  : p.na}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="flex items-center gap-2 text-xs text-ink-muted">
            <span>{item.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{dict.menu.inStock}</span>
            {product.off > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-accent">
                  {dict.menu.offLabel(formatNumber(product.off, locale))}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {item.title}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <RatingStars rating={product.score} size="md" />
            <span className="text-sm text-ink-secondary tabular-nums">
              {formatNumber(product.score.toFixed(1), locale)} ·{" "}
              {formatNumber(product.reviewCount + customReviews.length, locale)}{" "}
              {p.reviewsLabel}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3 tabular-nums">
            <span className="text-2xl font-semibold text-ink">
              {formatPrice(computedUnitPrice, locale)}
            </span>
            {product.off > 0 && (
              <span className="text-sm text-ink-muted line-through">
                {formatPrice(
                  product.price +
                    selectedSize.delta +
                    (product.hasMilk ? selectedMilk.delta : 0),
                  locale
                )}
              </span>
            )}
          </div>

          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {item.longDesc}
          </p>

          <p className="mt-4 text-sm text-ink">
            <span className="text-ink-muted">{p.tastingNotes}:</span>{" "}
            {item.tastingNotes.join(" · ")}
          </p>

          <div className="mt-7 space-y-6 border-t border-border-subtle pt-6">
            <div>
              <span className="block text-sm font-medium text-ink">{p.size}</span>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {sizeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedSize(option)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                      selectedSize.id === option.id
                        ? "border-espresso bg-espresso text-white"
                        : "border-border-subtle bg-surface-elevated text-ink-secondary hover:border-border-strong hover:text-ink"
                    }`}
                  >
                    <span>{localizeOptionLabel("size", option, locale)}</span>
                    {option.delta > 0 && (
                      <span
                        className={`ms-1 block text-[11px] tabular-nums sm:inline ${
                          selectedSize.id === option.id
                            ? "text-white/75"
                            : "text-ink-muted"
                        }`}
                      >
                        +{formatPrice(option.delta, locale)}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {product.hasMilk && (
              <div>
                <span className="block text-sm font-medium text-ink">
                  {p.milkChoice}
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {MILK_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedMilk(option)}
                      className={`rounded-lg border px-3 py-2.5 text-start text-sm font-medium transition-colors ${
                        selectedMilk.id === option.id
                          ? "border-espresso bg-espresso text-white"
                          : "border-border-subtle bg-surface-elevated text-ink-secondary hover:border-border-strong hover:text-ink"
                      }`}
                    >
                      <span>{localizeOptionLabel("milk", option, locale)}</span>
                      {option.delta > 0 && (
                        <span
                          className={`ms-1.5 text-xs tabular-nums ${
                            selectedMilk.id === option.id
                              ? "text-white/75"
                              : "text-ink-muted"
                          }`}
                        >
                          +{formatPrice(option.delta, locale)}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.variantGroup === "beans" && (
              <div>
                <span className="block text-sm font-medium text-ink">
                  {p.grindStyle}
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {GRIND_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedGrind(option)}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                        selectedGrind.id === option.id
                          ? "border-espresso bg-espresso text-white"
                          : "border-border-subtle bg-surface-elevated text-ink-secondary hover:border-border-strong hover:text-ink"
                      }`}
                    >
                      {localizeOptionLabel("grind", option, locale)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <div className="inline-flex h-12 items-center justify-between rounded-lg border border-border-strong bg-surface-elevated sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="inline-flex h-full w-10 items-center justify-center text-ink-secondary hover:text-ink"
                  aria-label="-"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-semibold text-ink tabular-nums">
                  {formatNumber(quantity, locale)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                  className="inline-flex h-full w-10 items-center justify-center text-ink-secondary hover:text-ink"
                  aria-label="+"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-espresso px-6 text-sm font-medium text-white transition-colors hover:bg-espresso-soft"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {p.addToBag} ·{" "}
                  <span className="tabular-nums">
                    {formatPrice(computedUnitPrice * quantity, locale)}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleSaved(product.id, item.title)}
                aria-label={item.title}
                className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-border-strong bg-surface-elevated text-ink transition-colors hover:bg-surface sm:w-12"
              >
                <Heart
                  className={`h-4 w-4 ${isSaved ? "fill-accent text-accent" : ""}`}
                />
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-border-subtle pt-6">
            <div className="flex gap-6 border-b border-border-subtle">
              {[
                { id: "notes", label: p.tabGuide },
                {
                  id: "reviews",
                  label: `${p.tabReviews} (${formatNumber(reviews.length, locale)})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? "text-ink after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:bg-accent"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === "notes" ? (
              <div className="mt-5 space-y-4 text-sm">
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-ink-muted">{p.method}</dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {item.brewGuide.method}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">{p.ratio}</dt>
                    <dd className="mt-0.5 font-medium text-ink tabular-nums">
                      {item.brewGuide.ratio}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">{p.temp}</dt>
                    <dd className="mt-0.5 font-medium text-ink tabular-nums">
                      {item.brewGuide.temp}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">{p.timing}</dt>
                    <dd className="mt-0.5 font-medium text-ink tabular-nums">
                      {item.brewGuide.time}
                    </dd>
                  </div>
                </dl>
                <div className="border-t border-border-subtle pt-4">
                  <p className="text-xs text-ink-muted">{p.dietaryAllergens}</p>
                  <p className="mt-1 text-ink-secondary">
                    {item.dietary.join(" · ")}
                    {item.allergens.length > 0
                      ? ` — ${p.contains}: ${item.allergens.join(", ")}`
                      : ` — ${p.noAllergens}`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                {reviews.length === 0 ? (
                  <p className="text-sm text-ink-secondary">{p.noReviews}</p>
                ) : (
                  <ul className="divide-y divide-border-subtle">
                    {reviews.map((review) => (
                      <li key={review.id} className="py-4 first:pt-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-ink">
                            {review.userName}
                          </p>
                          <RatingStars rating={review.rating || 5} />
                        </div>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {review.role} · {review.location} · {review.date}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {review.body}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}

                <form
                  onSubmit={handleReviewSubmit}
                  className="space-y-3 rounded-xl border border-border-subtle bg-surface/60 p-5"
                >
                  <h3 className="text-sm font-semibold text-ink">
                    {p.writeReview}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder={p.yourName}
                      className="h-10 rounded-lg border border-border-subtle bg-surface-elevated px-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                    />
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      aria-label={p.rating}
                      className="h-10 rounded-lg border border-border-subtle bg-surface-elevated px-3 text-sm text-ink focus:border-accent"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {p.stars(formatNumber(n, locale))}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={reviewBody}
                    onChange={(e) => setReviewBody(e.target.value)}
                    placeholder={p.reviewPlaceholder}
                    className="w-full rounded-lg border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-espresso px-5 text-xs font-medium text-white transition-colors hover:bg-espresso-soft"
                  >
                    {p.submitReview}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-border-subtle pt-14">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
              {p.pairsWell}
            </h2>
            <Link
              href="/menu"
              className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover whitespace-nowrap shrink-0"
            >
              {p.viewFullMenu}
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {relatedProducts.map((related) => (
              <MenuCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
