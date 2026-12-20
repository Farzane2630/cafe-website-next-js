# Roast & Ritual — Specialty Coffee Bar & Roastery

A warm, editorial specialty coffee storefront and table reservation experience built with Next.js, React, and Tailwind CSS.

## Highlights

- **Curated Menu & Product Explorer**: Client-side search across titles, origins, and tasting notes, category tabs (`Hot Coffee`, `Cold Coffee`, `Bakery`, `Whole Beans`), sorting, and saved favorites persisted in `localStorage`.
- **Configurable Product Detail Pages**: Dynamic variant pricing for drink size, milk choice, and bean grind style, brew guide specs, allergens, related pairings, and guest reviews with instant submission.
- **Slide-Over Bag & Demo Checkout**: Hydration-safe cart state with quantity steppers, free-delivery progress bar, promo code support (`RITUAL15`, `COBBLE10`), accessible toast notifications, and express checkout order confirmation (`RR-XXXX`).
- **Table Reservations & Upcoming Bookings**: Accessible validated reservation form backed by Next.js API routes with client-side upcoming bookings management and cancellation.
- **Performance & Accessibility**: Self-hosted `Fraunces` and `Plus Jakarta Sans` via `next/font/google`, lazy/eager image loading with graceful fallback containers, skip-to-content navigation, `focus-visible` states, tabular numerals, and `prefers-reduced-motion` support.
- **SEO Ready**: Reusable OpenGraph and Twitter Card metadata component across every route.

## Tech Stack

- **Framework**: Next.js (Pages Router — SSG, ISR, SSR, API Routes)
- **UI & Styling**: React 19, Tailwind CSS v4, Lucide Icons
- **Forms**: React Hook Form
- **State Persistence**: React Context + hydration-safe `localStorage`

## Project Structure

```text
Components/
  cart/       # Slide-over bag drawer & express checkout flow
  forms/      # Newsletter, reservation, and contact forms
  home/       # Editorial homepage sections
  layout/     # Navbar, Footer, PageHeader, and app shell
  menu/       # MenuCard & MenuExplorer with search/filter/sort
  product/    # ProductDetailView with variants & reviews
  ui/         # SmartImage, RatingStars, ToastContainer, SeoHead
context/      # CartContext & ToastContext
data/         # Rich coffee catalog, services, and reviews
lib/          # Currency formatting, class helpers, safe storage
pages/        # Next.js routes & hardened API endpoints
```

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel — Next.js is detected automatically with zero extra environment variables required.
3. Run `npm run build` as the build command (default) and deploy.
