import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_INFO } from "@/data/catalog";
import { formatNumber, formatPrice } from "@/lib/format";
import SmartImage from "@/Components/ui/SmartImage";

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    discountAmount,
    promoCode,
    promoMeta,
    total,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    applyPromoCode,
    placeDemoOrder,
  } = useCart();
  const { dict, locale } = useLanguage();
  const c = dict.cart;

  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState("bag");
  const [customerName, setCustomerName] = useState("");
  const [fulfillmentKey, setFulfillmentKey] = useState("pickup");
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen, closeDrawer]);

  const handleClose = () => {
    closeDrawer();
    window.setTimeout(() => {
      if (checkoutStep === "confirmed") {
        setCheckoutStep("bag");
        setReceipt(null);
      }
    }, 200);
  };

  if (!isDrawerOpen) return null;

  const remainingForFree = Math.max(0, SITE_INFO.freeDeliveryThreshold - subtotal);
  const progressPct = Math.min(
    100,
    (subtotal / SITE_INFO.freeDeliveryThreshold) * 100
  );

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    const fulfillmentLabel = fulfillmentKey === "pickup" ? c.pickup : c.delivery;
    const confirmed = placeDemoOrder({
      name: customerName.trim(),
      fulfillment: fulfillmentLabel,
    });
    setReceipt(confirmed);
    setCheckoutStep("confirmed");
    setCustomerName("");
    setPromoInput("");
    setPromoFeedback(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
    >
      <div
        className="fixed inset-0 bg-espresso/55 backdrop-blur-[2px] transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-canvas shadow-2xl">
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-ink" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-ink">
              {c.title}{" "}
              <span className="font-sans text-sm font-normal text-ink-muted tabular-nums">
                ({formatNumber(itemCount, locale)})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
            aria-label={c.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {checkoutStep === "confirmed" && receipt ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
              {c.confirmedTitle(receipt.orderId)}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-secondary">
              {c.confirmedBody(receipt.customerName, receipt.fulfillment)}
            </p>
            <div className="mt-6 w-full rounded-xl border border-border-subtle bg-surface-elevated p-4 text-start text-sm">
              <div className="flex justify-between text-ink-secondary">
                <span>{c.itemsLabel}</span>
                <span className="tabular-nums">
                  {formatNumber(
                    receipt.items.reduce((sum, i) => sum + i.quantity, 0),
                    locale
                  )}
                </span>
              </div>
              {receipt.discountAmount > 0 && (
                <div className="mt-1.5 flex justify-between text-accent">
                  <span>
                    {c.discount} ({receipt.promoCode})
                  </span>
                  <span className="tabular-nums">
                    -{formatPrice(receipt.discountAmount, locale)}
                  </span>
                </div>
              )}
              <div className="mt-2 flex justify-between border-t border-border-subtle pt-2 font-semibold text-ink">
                <span>{c.totalLabel}</span>
                <span className="tabular-nums">
                  {formatPrice(receipt.total, locale)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 h-11 w-full rounded-lg bg-espresso px-5 text-sm font-medium text-white transition-colors hover:bg-espresso-soft"
            >
              {c.continueBrowsing}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <ShoppingBag className="h-10 w-10 text-ink-muted/50" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
              {c.emptyTitle}
            </h3>
            <p className="mt-2 max-w-xs text-sm text-ink-secondary">
              {c.emptyBody}
            </p>
            <Link
              href="/menu"
              onClick={handleClose}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-espresso px-6 text-sm font-medium text-white transition-colors hover:bg-espresso-soft"
            >
              {c.browseMenu}
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-border-subtle bg-surface/60 px-6 py-3">
              <p className="text-xs text-ink-secondary">
                {remainingForFree === 0
                  ? c.freeUnlocked
                  : c.addMoreFree(formatPrice(remainingForFree, locale))}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border-subtle">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkoutStep === "checkout" ? (
                <form
                  id="demo-checkout-form"
                  onSubmit={handleConfirmOrder}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink">
                      {c.expressTitle}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{c.expressNote}</p>
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-sm font-medium text-ink"
                    >
                      {c.nameLabel}
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={c.namePlaceholder}
                      className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-surface-elevated px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
                    />
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-ink">
                      {c.fulfillmentLabel}
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      {[
                        { key: "pickup", label: c.pickup },
                        { key: "delivery", label: c.delivery },
                      ].map((option) => (
                        <button
                          key={option.key}
                          type="button"
                          onClick={() => setFulfillmentKey(option.key)}
                          className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${
                            fulfillmentKey === option.key
                              ? "border-espresso bg-espresso text-white"
                              : "border-border-subtle bg-surface-elevated text-ink-secondary hover:border-border-strong"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("bag")}
                    className="text-xs font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    {c.backToItems}
                  </button>
                </form>
              ) : (
                <ul className="divide-y divide-border-subtle">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-surface">
                        <SmartImage src={item.img} alt={item.title} />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/product/${item.id}`}
                              onClick={handleClose}
                              className="block truncate text-sm font-semibold text-ink hover:text-accent"
                            >
                              {item.title}
                            </Link>
                            <p className="mt-0.5 text-xs text-ink-muted">
                              {item.sizeLabel}
                              {item.extraLabel ? ` · ${item.extraLabel}` : ""}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            className="rounded p-1 text-ink-muted transition-colors hover:text-red-700"
                            aria-label={`${c.remove} ${item.title}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-border-subtle bg-surface-elevated">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              className="inline-flex h-8 w-8 items-center justify-center text-ink-secondary transition-colors hover:text-ink"
                              aria-label="-"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[1.75rem] text-center text-xs font-medium text-ink tabular-nums">
                              {formatNumber(item.quantity, locale)}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              className="inline-flex h-8 w-8 items-center justify-center text-ink-secondary transition-colors hover:text-ink"
                              aria-label="+"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-ink tabular-nums">
                            {formatPrice(item.unitPrice * item.quantity, locale)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-border-subtle bg-surface-elevated px-6 py-5">
              {checkoutStep === "bag" && (
                <form onSubmit={handleApplyPromo} className="mb-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={c.promoPlaceholder}
                      className="h-10 min-w-0 flex-1 rounded-lg border border-border-subtle bg-canvas px-3 text-xs text-ink placeholder:text-ink-muted focus:border-accent"
                    />
                    <button
                      type="submit"
                      className="h-10 rounded-lg border border-border-strong px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface whitespace-nowrap shrink-0"
                    >
                      {c.apply}
                    </button>
                  </div>
                  {(promoFeedback || promoMeta) && (
                    <p
                      className={`mt-1.5 text-xs ${
                        promoFeedback && !promoFeedback.ok
                          ? "text-red-700"
                          : "text-accent"
                      }`}
                    >
                      {promoFeedback?.message || promoMeta?.label}
                    </p>
                  )}
                </form>
              )}

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-ink-secondary">
                  <span>{c.subtotal}</span>
                  <span className="tabular-nums">{formatPrice(subtotal, locale)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-accent">
                    <span>
                      {c.discount} ({promoCode})
                    </span>
                    <span className="tabular-nums">
                      -{formatPrice(discountAmount, locale)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-border-subtle pt-2 font-semibold text-ink">
                  <span>{c.estimatedTotal}</span>
                  <span className="tabular-nums">{formatPrice(total, locale)}</span>
                </div>
              </div>

              {checkoutStep === "bag" ? (
                <button
                  type="button"
                  onClick={() => setCheckoutStep("checkout")}
                  className="mt-4 h-11 w-full rounded-lg bg-espresso px-5 text-sm font-medium text-white transition-colors hover:bg-espresso-soft"
                >
                  {c.proceedCheckout}
                </button>
              ) : (
                <button
                  type="submit"
                  form="demo-checkout-form"
                  className="mt-4 h-11 w-full rounded-lg bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  {c.placeOrder} · {formatPrice(total, locale)}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
