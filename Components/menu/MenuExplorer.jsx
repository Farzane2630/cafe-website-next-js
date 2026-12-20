import React, { useMemo, useState } from "react";
import { Heart, Search, X } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { localizeProduct } from "@/lib/localize";
import { formatNumber, getDiscountedPrice } from "@/lib/format";
import MenuCard from "./MenuCard";

const SORT_IDS = ["featured", "price-asc", "price-desc", "rating"];

export default function MenuExplorer({ products, initialQuery = "" }) {
  const { savedIds, hydrated } = useCart();
  const { locale, dict } = useLanguage();
  const m = dict.menu;

  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("featured");
  const [savedOnly, setSavedOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((raw) => {
      if (savedOnly && hydrated && !savedIds.includes(raw.id)) return false;
      if (category !== "all" && raw.type !== category) return false;
      if (!q) return true;
      const localized = localizeProduct(raw, locale);
      return (
        raw.title.toLowerCase().includes(q) ||
        localized.title.toLowerCase().includes(q) ||
        localized.categoryLabel.toLowerCase().includes(q) ||
        localized.origin.toLowerCase().includes(q) ||
        localized.tastingNotes.some((note) => note.toLowerCase().includes(q)) ||
        raw.tastingNotes.some((note) => note.toLowerCase().includes(q)) ||
        localized.desc.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort(
        (a, b) =>
          getDiscountedPrice(a.price, a.off) - getDiscountedPrice(b.price, b.off)
      );
    } else if (sortBy === "price-desc") {
      sorted.sort(
        (a, b) =>
          getDiscountedPrice(b.price, b.off) - getDiscountedPrice(a.price, a.off)
      );
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.score - a.score || b.reviewCount - a.reviewCount);
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [products, category, query, sortBy, savedOnly, savedIds, hydrated, locale]);

  const handleReset = () => {
    setCategory("all");
    setQuery("");
    setSortBy("featured");
    setSavedOnly(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-border-subtle pb-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-surface p-1"
            role="tablist"
            aria-label={m.pageTitle}
          >
            {CATEGORIES.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={category === tab.id}
                onClick={() => setCategory(tab.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  category === tab.id
                    ? "bg-surface-elevated text-ink shadow-sm"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {m.categories[tab.id] || tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={m.searchPlaceholder}
                aria-label={m.searchAria}
                className="h-10 w-full rounded-lg border border-border-subtle bg-surface-elevated ps-9 pe-8 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={m.clearSearch}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label={m.sortLabel}
              className="h-10 rounded-lg border border-border-subtle bg-surface-elevated px-3 text-sm text-ink focus:border-accent"
            >
              {SORT_IDS.map((id) => (
                <option key={id} value={id}>
                  {m.sortOptions[id]}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              aria-pressed={savedOnly}
              className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                savedOnly
                  ? "border-accent bg-accent text-white"
                  : "border-border-subtle bg-surface-elevated text-ink-secondary hover:border-border-strong hover:text-ink"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${savedOnly ? "fill-white" : ""}`}
                aria-hidden="true"
              />
              <span>
                {m.saved}{" "}
                <span className="tabular-nums">
                  ({formatNumber(hydrated ? savedIds.length : 0, locale)})
                </span>
              </span>
            </button>
          </div>
        </div>

        <p className="text-xs text-ink-muted tabular-nums">
          {m.showing(
            formatNumber(filtered.length, locale),
            formatNumber(products.length, locale)
          )}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-surface/50 px-6 py-16 text-center">
          <p className="font-serif text-xl font-semibold text-ink">{m.emptyTitle}</p>
          <p className="mt-2 text-sm text-ink-secondary">{m.emptyBody}</p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-espresso px-5 text-sm font-medium text-white transition-colors hover:bg-espresso-soft"
          >
            {m.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((product) => (
            <MenuCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
