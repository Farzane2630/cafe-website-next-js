import React from "react";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { localizeOptionLabel, localizeProduct } from "@/lib/localize";
import { formatNumber, formatPrice, getDiscountedPrice } from "@/lib/format";
import SmartImage from "@/Components/ui/SmartImage";
import { GRIND_OPTIONS, MILK_OPTIONS, SIZE_OPTIONS } from "@/data/catalog";

export default function MenuCard({ product }) {
  const { addItem, savedIds, toggleSaved, hydrated } = useCart();
  const { locale, dict } = useLanguage();
  const item = localizeProduct(product, locale);
  const isSaved = hydrated && savedIds.includes(product.id);
  const finalPrice = getDiscountedPrice(product.price, product.off);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSizeObj = SIZE_OPTIONS[product.variantGroup]?.[0];
    const defaultSize = defaultSizeObj
      ? localizeOptionLabel("size", defaultSizeObj, locale)
      : "Standard";
    const defaultExtra =
      product.variantGroup === "beans"
        ? localizeOptionLabel("grind", GRIND_OPTIONS[0], locale)
        : product.hasMilk
        ? localizeOptionLabel("milk", MILK_OPTIONS[0], locale)
        : "";
    addItem(item, 1, {
      unitPrice: finalPrice,
      sizeLabel: defaultSize,
      extraLabel: defaultExtra,
    });
  };

  const handleToggleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(product.id, item.title);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/product/${product.id}`}
        className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface"
      >
        <SmartImage
          src={product.img}
          alt={item.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <button
          type="button"
          onClick={handleToggleSave}
          aria-label={item.title}
          className="absolute end-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-canvas/90 text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-canvas"
        >
          <Heart
            className={`h-4 w-4 ${
              isSaved ? "fill-accent text-accent" : "text-ink-secondary"
            }`}
            aria-hidden="true"
          />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
          <span>{item.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{item.roast}</span>
          {product.off > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-accent">
                {dict.menu.offLabel(formatNumber(product.off, locale))}
              </span>
            </>
          )}
        </div>

        <Link
          href={`/product/${product.id}`}
          className="mt-1.5 font-serif text-lg font-semibold leading-snug text-ink transition-colors hover:text-accent"
        >
          {item.title}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
          {item.desc}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-ink">
              {formatPrice(finalPrice, locale)}
            </span>
            {product.off > 0 && (
              <span className="text-xs text-ink-muted line-through">
                {formatPrice(product.price, locale)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-espresso px-3.5 text-xs font-medium text-white transition-colors hover:bg-espresso-soft whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dict.menu.add}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
