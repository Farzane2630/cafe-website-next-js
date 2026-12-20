# Roast & Ritual — Bilingual Specialty Coffee Bar & Micro-Roastery

A production-grade, bilingual (**English LTR / Persian RTL**) specialty coffee storefront and table reservation experience built with **Next.js 16 (Pages Router)**, **React 19**, and **Tailwind CSS v4**.

Originally refactored from a basic tutorial project into a portfolio case study demonstrating real-world frontend architecture, performance discipline, internationalized RTL engineering, accessibility, and deployment hardening.

**Live Demo:** [https://cafe-website-pi.vercel.app](https://cafe-website-pi.vercel.app)

---

## Why This Project Matters (For Hiring Managers & Recruiters)

Instead of shipping a static landing page, this project treats a neighborhood coffee bar as a real consumer product—covering **mixed rendering strategies (SSG, ISR, SSR, API Routes)**, **hydration-safe state persistence**, **idiomatic bilingual UX with RTL typography**, **defensive media handling**, and **end-to-end deployment debugging** on Vercel.

Every engineering choice below reflects a deliberate trade-off between user experience, bundle simplicity, maintainability, and honest production readiness.

---

## Key Capabilities

- **Curated Menu Explorer & Dual View Modes** — Client-side search across titles, origins, and tasting notes, category filtering (`Hot Coffee`, `Cold Coffee`, `Bakery`, `Whole Beans`), sorting, saved favorites in `localStorage`, and a Gallery / Tasting List toggle on the homepage.
- **Configurable Product Detail Pages (12 Static Routes)** — Variant pricing across drink size, milk choice, and bean grind style, brew guide specs, allergens, related pairings, and guest reviews with inline submission.
- **Hydration-Safe Bag & Express Demo Checkout** — Slide-over drawer with quantity steppers, free-delivery progress indicator, promo codes (`RITUAL15`, `COBBLE10`), accessible toast notifications, Escape-key and scroll-lock management, and generated receipt IDs (`RR-XXXX`).
- **Table Reservations & Booking Management** — Validated forms (`react-hook-form`) backed by Next.js API routes, paired with client-side upcoming bookings and cancellation.
- **Fluent Bilingual & RTL Support (`en` / `fa`)** — Natural, idiomatic Iranian Persian copy (never word-for-word translation), dynamic `lang` and `dir` switching, Persian digit localization (`۰-۹`), CSS logical properties, and a brand wordmark (`Roast & Ritual`) kept strictly in English with bidirectional isolation.
- **Editorial Typography & Design System** — Warm linen paper aesthetic driven by Tailwind CSS v4 `@theme inline` tokens, self-hosted `next/font/google` pairings (`Fraunces` + `Plus Jakarta Sans` for English; `Markazi Text` + `Vazirmatn` for Persian), a subtle SVG paper-grain overlay, and an inline SVG circular roaster stamp.
- **Accessibility & SEO** — Skip-to-content navigation, semantic landmarks, `focus-visible` outlines, tabular numerals for prices/quantities, `prefers-reduced-motion` support, graceful image fallbacks, and per-route OpenGraph / Twitter Card metadata via `SeoHead`.

---

## Architecture & Next.js Rendering Strategy

Routes are intentionally assigned the lightest rendering mode that fits their data freshness needs (verified against `next build`):

| Route | Mode | Revalidate | Why This Strategy |
| --- | --- | --- | --- |
| `/` | SSG + ISR | `12h` | Fast first paint for editorial hero and featured catalog; refreshes cleanly without full redeploys. |
| `/menu` | SSG + ISR | `12h` | Serves the full catalog statically while filtering/sorting run instantaneously on the client. |
| `/product/[id]` | SSG + ISR (`fallback: false`) | `12h` | Pre-generates all 12 catalog pages at build time for instant navigation and complete SEO metadata. |
| `/service`, `/testimonial` | SSG + ISR | `12h` | Mostly editorial content suited for cached static HTML with periodic regeneration. |
| `/about`, `/contact`, `/reservation`, `/404` | Static | — | Pure client-interactive or informational shells with zero server work per request. |
| `/search` | SSR | Per request | Safely parses arbitrary `?q=` query strings server-side to hydrate search results immediately. |
| `/api/messages`, `/api/newsLetters`, `/api/offers`, `/api/reservation` | API Routes | Dynamic | Decoupled server endpoints with method guards (`405`), JSON parsing, and input validation (`400`/`201`). |

---

## Engineering Decisions & Trade-Offs

| Decision | Chosen Approach | Alternative Considered | Trade-Off & Rationale |
| --- | --- | --- | --- |
| **Router Architecture** | Keep **Next.js Pages Router** on Next 16 | Rewrite to App Router (`app/`) | Minimizes migration risk on an existing codebase while still demonstrating `getStaticProps`, `getStaticPaths`, ISR, `getServerSideProps`, and API routes cleanly. |
| **Client State & Persistence** | **React Context** (`LanguageContext`, `ToastContext`, `CartContext`) + safe `localStorage` | Redux / Zustand / external DB | Zero extra runtime dependency and instant offline-friendly demo persistence. Trade-off: state is scoped per browser rather than synced across devices. |
| **Bilingual Typography** | **4 self-hosted fonts** via `next/font/google` (`Fraunces`, `Plus Jakarta Sans`, `Markazi Text`, `Vazirmatn`) | Single system font stack or CDN `<link>` tags | Eliminates external font requests and layout shift (`display: "swap"`) while giving Persian headings warm literary character. Trade-off: slightly larger initial font variable footprint in exchange for cohesive cross-script craft. |
| **Styling & RTL** | **Tailwind CSS v4** `@theme inline` tokens + CSS logical properties (`inset-inline-start`, `text-start`, `rtl:rotate-180`) | Legacy CSS Modules / Bootstrap | Single token sheet drives both themes/scripts and flips layouts automatically without duplicating stylesheets. |
| **Data & Backend Layer** | Typed local catalog (`data/catalog.js`, `data/catalogFa.js`) + hardened Next.js API routes | External mock server (`json-server` on Glitch) or managed DB | Removes single points of failure after the legacy external mock host shut down, keeping deployment zero-config on Vercel. Trade-off: in-memory API mutations are ephemeral across serverless cold starts. |
| **Image Handling** | `SmartImage` wrapper with `loading`/`fetchPriority` hints, graceful fallback UI, and `images.unoptimized: true` | Next.js Image Optimization API | Keeps deployments portable across hosts without optimizer billing/configuration limits. Trade-off: images must be sized and compressed ahead of time, and containers must lock aspect ratios explicitly. |
| **Interactive Localization** | Custom lightweight dictionary (`data/i18n.js`) + localization helpers (`lib/localize.js`) | `next-intl` / `i18next` | Zero dependency overhead and complete control over idiomatic Persian copy and digit formatting for two locales. Trade-off: larger multi-locale teams would adopt ICU message formatting and sub-path routing (`/fa/...`) for indexed bilingual SEO. |

---

## Key Challenges & Lessons Learned

1. **Rescuing a Legacy Codebase Without Broken External Dependencies**
   The original repository relied on a defunct Glitch mock backend, `<Link>` components misused inside `next/document` `<Head>`, fragile relative navbar paths, and blocking `window.alert()` dialogs. All fetches were migrated to local structured data and validated API routes, routing was normalized, and blocking alerts were replaced with inline form states and accessible toasts.

2. **Getting RTL & Bidirectional Typography Right (Not Just `dir="rtl"`)**
   - *Copy quality*: Machine-translated cafe terminology feels stiff, so Persian strings were rewritten into fluent, idiomatic coffee-bar Persian.
   - *Mixed-script isolation*: The brand name **Roast & Ritual** stays in English even in Persian mode; wrapping it with `direction: ltr; unicode-bidi: isolate;` and locking it to `Fraunces` prevents punctuation reversal and font mismatch inside RTL headers/footers.
   - *Optical scaling & ligatures*: `Markazi Text` runs optically smaller than `Fraunces` at identical pixel sizes, so Persian `h2` headings receive a slight optical bump (`1.18em`) and body copy uses generous `line-height: 1.8`. `letter-spacing` is reset to `0` for Persian so cursive letter connections never break, and the circular SVG stamp stays in English to keep `<textPath>` glyphs intact.
   - *Numerals*: `lib/format.js` maps prices, quantities, and bag counts cleanly to Persian digits (`۰-۹`) while keeping layout alignment stable with `tabular-nums`.

3. **Preventing React Hydration Mismatches**
   Reading `localStorage` or mutating `document.documentElement.dir`/`lang` during SSR causes hydration warnings. Both `LanguageContext` and `CartContext` initialize deterministically for SSR (`"en"` / empty collections), hydrate in `useEffect`, and gate writes behind `mounted`/`hydrated` flags. `lib/storage.js` wraps storage access in `try/catch` to survive private browsing and quota errors.

4. **Eliminating Uneven Image Heights Inside Flex Cards**
   Mixing `16:9` and `4:3` editorial photographs inside flex-column cards caused neighboring cards (notably on `/service`) to expand to different heights. Locking every media frame with `relative aspect-[16/10]` (or `aspect-[4/3]`) plus `w-full shrink-0 overflow-hidden` and positioning `SmartImage` with `absolute inset-0 h-full w-full object-cover` guarantees crisp horizontal alignment across breakpoints.

5. **Real Vercel & Next.js 16 Deployment Pitfalls**
   - *Discontinued Node.js runtime*: Vercel rejected deployments referencing discontinued Node.js `20.x`. Pinning `"engines": { "node": "26.x" }` in `package.json` explicitly takes precedence over dashboard defaults (align **Settings → General → Node.js Version** to `26.x` as well).
   - *Prerender environment sensitivity*: Running `next build` while `NODE_ENV=development` is set in the shell triggers `NextRouter was not mounted` during static prerendering—production builds must run with `NODE_ENV=production`.
   - *Lockfile & tooling alignment*: Keeping `bun.lock` alongside npm-oriented Dependabot rules can cause frozen-lockfile mismatches if Dependabot bumps dependencies without regenerating the Bun lockfile. Also note Next.js 16 removed the legacy `next lint` command, so linting requires an explicit ESLint flat config.

---

## What I'd Improve Next (Production Roadmap)

Being transparent about what stands between a portfolio demo and a multi-region production storefront:

- **Persistent Backend**: Replace in-memory API route arrays (`pages/api/*`) with PostgreSQL/Prisma or Firestore plus rate limiting and CSRF protection so reservations, orders, and messages survive serverless cold starts.
- **URL-Based i18n Routing**: Move from client-toggled locale state to localized routes (`/en`, `/fa`) so search engines can index both languages independently and users can share Persian links directly.
- **Automated Quality Gates**: Add ESLint 9 flat config (replacing legacy `next lint`), Vitest unit tests for pricing/promo/localization utilities, and Playwright E2E coverage for add-to-bag, RTL toggle, and reservation flows.
- **Cleanup & Supply Chain Hygiene**: Standardize on one package manager/lockfile (`package-lock.json` or Bun-aligned Dependabot), remove unused legacy dependencies, and swap the `relatedProducts` sort comparator on `/product/[id]` so same-category pairings sort first rather than last.
- **Real Payments & Auth**: Integrate Stripe Checkout for real fulfillment and guest order history.

---

## Project Structure

```text
Components/
  cart/       # Slide-over bag drawer, promo codes & express checkout receipt
  forms/      # Validated newsletter, reservation & contact forms
  home/       # Full-bleed hero, roast ledger, tabbed menu, craft story & reviews
  layout/     # App shell, skip link, Navbar, Footer & PageHeader
  menu/       # MenuCard & MenuExplorer (search, filter, sort, favorites)
  product/    # ProductDetailView (variant pricing, brew guide & comments)
  ui/         # SmartImage, RatingStars, RoasterStamp, ToastContainer & SeoHead
context/      # LanguageContext (EN/FA + RTL), CartContext & ToastContext
data/         # Structured EN/FA catalogs, services, reviews & i18n dictionaries
lib/          # Currency/Persian digit formatting, localization & safe storage
pages/        # Next.js Pages Router routes & validated API endpoints
public/       # Static photography assets & favicon
styles/       # Tailwind CSS v4 @theme tokens, RTL typography & grain texture
```

---

## Local Development

Requires **Node.js 26.x** (matching `package.json` `engines.node` and Vercel).

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build Check

```bash
NODE_ENV=production npm run build
npm run start
```

---

## Deploying to Vercel

1. Push changes to your GitHub repository.
2. Confirm **Project Settings → General → Node.js Version** is set to **26.x** (matches `"engines": { "node": "26.x" }` in `package.json`).
3. Deploy with the default `next build` command — no environment variables are required for the demo storefront.
4. If migrating away from Bun, remove `bun.lock` and commit `package-lock.json` so Dependabot PRs stay in sync with Vercel installs.
