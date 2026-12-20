# DXB Cleaning — Next.js Website

Professional website for **DXB Cleaning** (Dubai home cleaning), built with
Next.js 15 (App Router) + TypeScript. The page structure follows the
"DXB Cleaning Topical Map" document: 1 pillar + Tier 1/2/3 service, area,
price and guide pages, plus a homepage, guides index, About, Reviews and a
booking page. All pages are statically generated from typed content data.

Five services are **gated** (written but not confirmed as offered — see
"Confirming a gated service" below), so they are not live by default.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
NEXT_PUBLIC_SITE_URL=https://www.your-real-domain.ae npm run build
npm run start
```

Other scripts: `npm run lint` (ESLint, Next core-web-vitals + TypeScript),
`npm run typecheck` (strict TS, unused locals/parameters are errors).

Deploy: push to GitHub and import into Vercel, setting the environment
variable below — or run `npm run build` on any Node host.

## Domain (required for production)

Canonical URLs, the sitemap, robots.txt and OpenGraph tags all use
**`NEXT_PUBLIC_SITE_URL`** — set it to the real domain, e.g.
`https://www.dxb-cleaning.ae` (a trailing slash is fine, it is stripped).

- Without it, local development falls back to the placeholder
  `https://www.dxb-cleaning.example`.
- **A production build fails with a clear error while the placeholder is
  in use**, so wrong canonicals can never ship by accident.
- For a preview build without the real domain, override deliberately:
  `ALLOW_PLACEHOLDER_DOMAIN=1 npm run build`.

On Vercel: Project → Settings → Environment Variables →
`NEXT_PUBLIC_SITE_URL` (Production), then redeploy.

## Folder structure (simple on purpose)

```
app/                  Routes only — thin files that render components
  page.tsx            Homepage
  cleaning-services-dubai/[[...slug]]/page.tsx
                      ALL topical pages + guides index, generated
                      from content data (no hand-written route per page)
  about/  reviews/  book-a-clean/
  sitemap.ts  robots.ts  layout.tsx  globals.css
  fonts/              Self-hosted Manrope (woff2, OFL licence included)

components/
  layout/             Header, Footer, NavLinks.tsx (desktop + mobile nav)
  sections/           ContentPage (the template every content page uses),
                      CtaBand, EnquiryForm
  ui/                 Breadcrumbs, FAQ accordion, page card, JSON-LD

content/              ← EDIT CONTENT HERE
  site.ts             Brand, contact details, navigation, the
                      service-confirmation switch, reviews
  images.ts           Image registry (files in public/images)
  pages/              One typed record per page, split by tier:
    pillar-tier1.ts   Pillar + Tier 1 services/prices/areas
    tier2.ts          Tier 2 services, prices, guides
    areas.ts          Area pages
    guides.ts         Tier 3 guides
    support.ts        Guides index, About, Reviews
    index.ts          Combines everything into allPages

lib/
  types.ts            The SitePage shape every page record follows
  content.ts          Repository — the ONLY way components/routes read
                      content (getSite, getMainNav, getAllPages,
                      getPageByPath, getChildren, getRelated,
                      getBreadcrumbs, getBookableServices, getGuides,
                      getAreas, getSupportPage, getImage, getReviews,
                      getPriceTable)
  seo.ts              Metadata builder + editorial/last-updated helpers
  structured-data.ts  JSON-LD: LocalBusiness, WebSite, Service, Article,
                      FAQPage, BreadcrumbList
  inline-links.tsx    Safe `[anchor](/internal/path/)` link parsing
  site-url.ts         Domain resolution + production placeholder guard

public/images/        Logo + photos (self-contained, no external images)
```

## Where to edit things

| Task | File |
| --- | --- |
| Phone, WhatsApp, email, address, hours, licence | `content/site.ts` → `contact` |
| Domain | `NEXT_PUBLIC_SITE_URL` env var (see above) |
| Page text, FAQs, checklists, keywords | `content/pages/*.ts` |
| Add a new page | Add one record to the right file in `content/pages/` — route, sitemap and breadcrumbs follow from the record; cards appear where you wire the page in via a parent (`parentId`) or another page's `relatedIds` |
| Prices | `priceTable` on the price pages (see below) — none are invented |
| Reviews | `reviews` array in `content/site.ts` (see below) |
| Confirm a gated service | `confirmedServiceIds` in `content/site.ts` (see below) |
| Images | Every page has a unique, service-matched photo in `public/images/` (Pexels free-licence stock, optimised locally; alts in `content/images.ts`). Replace with real DXB team/before-after photos before launch where possible — keep file names or edit `content/images.ts` |
| Colours / design | CSS variables at the top of `app/globals.css` |
| Navigation | `mainNav` in `content/site.ts` (read via `getMainNav()`) |

### Contact details

Fill in `contact` in `content/site.ts`. Anything left empty is simply not
shown — the site never displays placeholder numbers. As soon as WhatsApp
and/or email are filled in, the booking form gains "Send via WhatsApp" /
"Send via Email" buttons with the enquiry pre-filled; a phone number adds
a call button. With no contact details at all, the form still validates
and produces a clean, copyable enquiry summary.

Formats: `phone` is display format (`"+971 50 000 0000"`), `whatsapp` is
digits only with country code (`"971500000000"`), `openingHours` is free
text (`"Mon–Sat, 8am–8pm"`), `licenceNumber` shows on About when filled.

### Confirming a gated service

These services are written but **not confirmed as offered**, so their
pages are gated (`needsConfirmation: true`): no route, no sitemap entry,
and they appear in no card, menu, breadcrumb, related list or booking
dropdown.

| Id | Service |
| --- | --- |
| `T1-8` | Home Cleaning |
| `T2-6` | Sofa Cleaning |
| `T2-7` | Mattress Cleaning |
| `T2-8` | Carpet Cleaning |
| `T2-9` | AC Duct Cleaning |

Once the business confirms it offers one, add its id to
**`confirmedServiceIds`** in `content/site.ts` and rebuild — that single
change publishes the page everywhere. Removing the id gates it again.
Never link to a gated path from live copy before confirming it.

### Prices (price-table data shape)

Price pages carry a `priceTable` in their page record. It renders **only
when `rows` is non-empty**, so the current empty tables show nothing.
When the client supplies real prices, fill it in like this:

```ts
priceTable: {
  caption: "Deep cleaning prices by property size", // optional
  headers: ["Property", "From (AED)", "Typical duration"],
  rows: [
    ["Studio", "…", "…"],
    ["1-bedroom apartment", "…", "…"],
    ["Villa", "…", "…"],
  ],
},
```

Each row is a list of cell strings in the same order as `headers`.
Templates read it through `getPriceTable(page)` in `lib/content.ts`,
which returns `null` while there is nothing to show. The same
`ContentTable` shape is used for tables inside content sections
(`sections[].table`).

### Reviews

Add genuine, verified reviews to the `reviews` array in
`content/site.ts`:

```ts
{ author: "Sara A.", area: "Dubai Marina", service: "Move-Out Cleaning",
  rating: 5, text: "…", date: "2027-01-15" }
```

While the array is empty, `/reviews/` shows an honest empty state, is
`noindex`, and is excluded from the sitemap. The first real review flips
all of that automatically (sitemap priority 0.5). Never invent reviews
or ratings.

### Page copy and inline links

Each page record has `intro`, `highlights`, optional `checklist`,
`sections` (`heading`, `paragraphs`, optional `list` and `table`),
`faqs`, and an `updatedAt` ISO date shown as the last-updated line and
used as the sitemap `lastModified` — bump it when you revise copy.

Inline links in copy use markdown style with internal paths only:
`[deep cleaning in Dubai](/cleaning-services-dubai/deep-cleaning/)`.
External or malformed links render as plain text, never as HTML.

## Adding the backend / CMS later

Components and routes **never import the data files directly** — they call
the repository functions in `lib/content.ts` (this is enforced by
convention and checked by grep: no `@/content/*` imports outside `lib/`).
To plug in a backend or CMS:

1. Keep the `SitePage` shape in `lib/types.ts` as your API/CMS schema.
2. Re-implement the functions in `lib/content.ts` to fetch from your
   backend (e.g. `fetch()` to your API, or a database query), keeping the
   gated-service filtering.
3. Nothing else changes — routes, SEO, sitemap and components keep working.

For the booking form, replace the summary step in
`components/sections/EnquiryForm.tsx` with a POST to your API route
(e.g. `app/api/enquiries/route.ts`) when the backend exists.

## Before going live — owner checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain (production build
      refuses the placeholder without it)
- [ ] Fill in real phone, WhatsApp, email, address and opening hours in
      `content/site.ts`
- [ ] Add real prices to the price pages' `priceTable` rows
- [ ] Add trade licence number (shows on About when filled)
- [ ] Confirm each gated service, then add its id to
      `confirmedServiceIds` — or leave it gated
- [ ] Collect genuine reviews for `/reviews/`
- [ ] Submit `https://<domain>/sitemap.xml` in Google Search Console

## Tech

- Next.js 15.5.31 (App Router, stable) + React 19.1.10 + TypeScript
  (strict, no unused locals/parameters); versions pinned exactly
- Node 20.9 or newer required
- No CSS framework — one clean stylesheet with design variables
- Manrope self-hosted via `next/font/local` (builds work offline)
- Per-page metadata (canonical, OpenGraph, Twitter; guides are
  `og:type=article`), JSON-LD, sitemap with `lastModified`, robots
- Security headers + `poweredByHeader: false` in `next.config.mjs`
- Trailing-slash URLs, matching the topical map's URL rules
