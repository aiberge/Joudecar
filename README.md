# Joude Car — joudecar.net

Next.js 14 (App Router) · Tailwind CSS · shadcn/ui (Radix) · framer-motion · lenis · embla · react-day-picker · react-hook-form + zod · sonner

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where to edit

| What | File |
|---|---|
| Phone, WhatsApp, address, socials, pick-up places | `lib/site.ts` |
| Cars, prices, specs, photos | `lib/cars.ts` (`studioImage` = new uniform photo) |
| Section photos (hero, airport, about…) | `lib/images.ts` — `src: null` shows a placeholder |
| FAQ / rental conditions | `lib/faq.ts` |
| Customer reviews (section hidden while empty) | `lib/reviews.ts` |

New images go in `public/images/` (sections) and `public/images/cars/` (cars). Prompts are in the redesign plan.

## Booking flow

Hero search bar → `/flotte?du=…&au=…&lieu=…` → car page `/flotte/[slug]` keeps the dates, shows the live total, and opens WhatsApp with a pre-filled booking message. No payment, no backend.
