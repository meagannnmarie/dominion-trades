# Dominion Trades — Landing Page

A premium, luxury-fintech landing page for **Dominion Trades**, built to sell two
offers: **Community Membership** and **Private 1-on-1 Coaching with Emond**.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

---

## Tech Stack

- **Next.js 16** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** — custom luxury fintech design tokens
- **Framer Motion** — scroll reveals, floating cards, hover/parallax micro-interactions
- **shadcn/ui-style components** — Button, Badge, Accordion (Radix primitives)
- **lucide-react** — icon set
- Fully responsive, mobile-first, optimized for Vercel deployment

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the site hot-reloads as you edit.

### 3. Build for production

```bash
npm run build
npm start
```

`npm run build` should complete with **zero errors**. If you see a font-fetch
error locally, it usually means your network/firewall is blocking
`fonts.googleapis.com` — this resolves automatically on Vercel, which has open
internet access during builds.

---

## Project Structure

```
src/
  app/
    layout.tsx        — root layout, fonts (Geist + Inter), SEO metadata
    page.tsx           — assembles all homepage sections
    globals.css        — design tokens (colors, glass, glow, animations)
    sitemap.ts          — auto-generated sitemap.xml
    robots.ts            — auto-generated robots.txt
  components/
    header.tsx           — sticky nav, frosted glass on scroll
    footer.tsx            — nav, social links, legal
    hero-visual.tsx         — Emond photo + floating glass UI cards
    floating-card.tsx        — reusable floating glass card
    candlestick-bg.tsx        — ambient animated chart background
    sections/
      hero.tsx / hero-client.tsx           — split hero, headline, CTAs
      paths.tsx                             — "Choose Your Path" 3-card offer grid
      why-dominion.tsx                       — 5 feature cards
      meet-emond.tsx / meet-emond-client.tsx  — bio + editable stat cards
      member-benefits.tsx                      — "What Members Receive" grid
      testimonials.tsx                          — testimonial cards (placeholders)
      faq.tsx                                    — accordion FAQ
      final-cta.tsx                                — closing CTA section
    ui/
      button.tsx, badge.tsx, accordion.tsx, reveal.tsx
  lib/
    site-config.ts      — single source of truth for all editable copy,
                           links, stats, testimonials, and FAQ content
    utils.ts             — cn() classname helper
public/
  images/
    README.md            — image drop-in instructions (see below)
```

---

## Editing Content

**Almost everything on the page is editable from one file:**
`src/lib/site-config.ts`

This includes:
- Whop checkout URL and booking (coaching) URL
- Social links (Instagram, TikTok, Discord, X)
- Hero feature pills, trust-row quote
- All three "Choose Your Path" offer cards (features, pricing CTA labels)
- "Why Dominion" feature list
- Emond's bio copy and stat cards
- Member benefits grid
- Testimonials
- FAQ questions/answers

**No invented stats or testimonials are included.** Placeholder values are
clearly marked in the file (e.g. dash stat values, placeholder quotes) —
replace these with real, verifiable numbers and permissioned member quotes
before launch.

---

## Adding Images

See `public/images/README.md` for full details. In short, these files live in
`public/images/`:

| File | Used in | Status |
|---|---|---|
| `emond-hero.png` | Hero section (right side) | Included — cropped from uploaded photo |
| `emond-portrait.png` | "Meet Emond" section | Included — cropped from uploaded photo |
| `og-cover.jpg` (1200x630) | Social share previews | Not yet added — add before sharing the link publicly |

The current hero/portrait images are straightforward crops of the original
photo (no background change). If you later get a version with the background
replaced by a luxury trading-office scene, overwrite these same filenames —
no code changes needed.

---

## SEO

- Full metadata (title template, description, keywords) in `src/app/layout.tsx`
- OpenGraph + Twitter card metadata (update the `siteUrl` constant and add
  `og-cover.jpg` before launch)
- Auto-generated `sitemap.xml` and `robots.txt` (update `siteUrl` in
  `src/app/sitemap.ts` and `src/app/robots.ts` to your final domain)

---

## Deployment (GitHub to Vercel)

1. Push this project to a new GitHub repository.
2. Go to vercel.com, click Add New Project, and import the repo.
3. Vercel auto-detects Next.js — no config needed. Click Deploy.
4. Once live, go to Project Settings, then Domains, and add your custom
   domain (e.g. dominiontrades.com). Update DNS at your registrar with the
   records Vercel provides.
5. Update the `siteUrl` constant in `src/app/layout.tsx`, `src/app/sitemap.ts`,
   and `src/app/robots.ts` to match your final domain, then redeploy.

---

## Design Tokens

Defined in `src/app/globals.css`:

| Token | Hex |
|---|---|
| Matte Black | #050505 |
| Charcoal | #111111 |
| Gold | #D4AF37 |
| White/Cream | #F8F8F8 |
| Emerald | #00C853 |

Typography: Geist (display/headlines) + Inter (body), loaded via
next/font/google.

---

## Notes

- All CTA buttons point to the Whop checkout (site.whopUrl) or the coaching
  booking link (site.bookingUrl) — both defined in site-config.ts. The
  booking URL is currently a placeholder Calendly link and needs to be
  replaced with the real one.
- Reduced-motion is respected throughout (prefers-reduced-motion).
- Mobile nav, spacing, and touch targets have been tuned for small screens —
  no horizontal scroll at any breakpoint.
