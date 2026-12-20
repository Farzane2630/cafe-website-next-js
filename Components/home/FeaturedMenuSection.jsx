import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, LayoutGrid, List, Plus } from "lucide-react";
import MenuCard from "@/Components/menu/MenuCard";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { localizeProduct } from "@/lib/localize";
import { formatNumber, formatPrice, getDiscountedPrice } from "@/lib/format";
import { GRIND_OPTIONS, MILK_OPTIONS, SIZE_OPTIONS } from "@/data/catalog";

const TAB_KEYS = ["featured", "hot", "cold", "bakery", "beans"];

export default function FeaturedMenuSection({ products }) {
  const { locale, dict } = useLanguage();
  const { addItem } = useCart();
  const h = dict.home;
  const [activeTab, setActiveTab] = useState("featured");
  const [viewMode, setViewMode] = useState("cards");

  const visibleProducts = useMemo(() => {
    const filtered =
      activeTab === "featured"
        ? products.filter((item) => item.featured).slice(0, 6)
        : products.filter((item) => item.type === activeTab).slice(0, 6);
    return filtered.map((item) => localizeProduct(item, locale));
  }, [products, activeTab, locale]);

  const handleQuickAdd = (product) => {
    const defaultSize =
      SIZE_OPTIONS[product.variantGroup]?.[0]?.label || "Standard";
    const defaultExtra =
      product.variantGroup === "beans"
        ? GRIND_OPTIONS[0].label
        : product.hasMilk
        ? MILK_OPTIONS[0].label
        : "";
    addItem(product, 1, {
      unitPrice: getDiscountedPrice(product.price, product.off),
      sizeLabel: defaultSize,
      extraLabel: defaultExtra,
    });
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-accent">{h.barEyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {h.barTitle}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {h.barSubtitle}
          </p>
        </div>

        <Link
          href="/menu"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent whitespace-nowrap shrink-0"
        >
          <span>
            {h.fullMenu} ({formatNumber(products.length, locale)})
          </span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-surface p-1"
          role="tablist"
          aria-label={h.barTitle}
        >
          {TAB_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeTab === key}
              onClick={() => setActiveTab(key)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === key
                  ? "bg-surface-elevated text-ink shadow-sm"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {h.tabs[key]}
            </button>
          ))}
        </div>

        <div className="inline-flex self-start rounded-lg border border-border-subtle bg-surface-elevated p-1 sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            aria-pressed={viewMode === "cards"}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === "cards"
                ? "bg-espresso text-white"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{h.viewCards}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("ledger")}
            aria-pressed={viewMode === "ledger"}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === "ledger"
                ? "bg-espresso text-white"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{h.viewLedger}</span>
          </button>
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleProducts.map((product) => (
            <MenuCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
          {visibleProducts.map((product) => {
            const finalPrice = getDiscountedPrice(product.price, product.off);
            return (
              <div
                key={product.id}
                className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <Link
                      href={`/product/${product.id}`}
                      className="font-serif text-lg font-semibold text-ink transition-colors hover:text-accent"
                    >
                      {product.title}
                    </Link>
                    <span className="text-xs text-ink-muted">
                      {product.origin} · {product.roast}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {product.tastingNotes.join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-base font-semibold text-ink tabular-nums">
                    {formatPrice(finalPrice, locale)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-strong bg-surface-elevated px-3.5 text-xs font-medium text-ink transition-colors hover:border-espresso hover:bg-espresso hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.menu.add}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
