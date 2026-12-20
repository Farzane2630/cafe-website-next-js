import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Globe, Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { cn, formatNumber } from "@/lib/format";

export default function Navbar() {
  const router = useRouter();
  const { itemCount, openDrawer, hydrated } = useCart();
  const { dict, locale, toggleLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/menu", label: dict.nav.menu },
    { href: "/about", label: dict.nav.story },
    { href: "/service", label: dict.nav.services },
    { href: "/reservation", label: dict.nav.reserve },
    { href: "/contact", label: dict.nav.contact },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [router.asPath]);

  const isActive = (href) => {
    if (href === "/menu" && router.pathname.startsWith("/product/")) return true;
    return router.pathname === href;
  };

  const countLabel = formatNumber(hydrated ? itemCount : 0, locale);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/90 bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:gap-8 lg:px-8">
        <Link
          href="/"
          dir="ltr"
          className="brand-wordmark text-xl font-semibold text-ink whitespace-nowrap shrink-0"
        >
          Roast &amp; Ritual
        </Link>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0",
                isActive(link.href)
                  ? "text-ink after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:bg-accent"
                  : "text-ink-secondary hover:text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={dict.nav.switchLangAria}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-3 text-xs font-semibold text-ink transition-colors hover:border-border-strong hover:bg-surface whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{dict.nav.switchLang}</span>
          </button>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-espresso px-3.5 text-sm font-medium text-white transition-colors hover:bg-espresso-soft whitespace-nowrap shrink-0 sm:px-4"
            aria-label={`${dict.nav.openBag}, ${countLabel}`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>
              {dict.nav.bag}{" "}
              <span className="tabular-nums text-white/80">({countLabel})</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-ink transition-colors hover:bg-surface md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-border-subtle bg-canvas px-5 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-surface text-ink"
                    : "text-ink-secondary hover:bg-surface hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/testimonial"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
            >
              {dict.nav.reviews}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
