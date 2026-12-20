import type { NavItem, SiteConfig } from "@/lib/types";

/**
 * Single source of truth for brand + contact details.
 *
 * TODO (owner): fill in the real details below. Anything left empty is
 * simply not shown on the site — no placeholder numbers are ever rendered.
 * The domain is NOT set here: use the NEXT_PUBLIC_SITE_URL environment
 * variable (see README). Components read all of this via lib/content.ts
 * (`getSite()`, `getMainNav()`, `getBookingHref()`, `getReviews()`).
 */
export const site: SiteConfig = {
  name: "DXB Cleaning",
  tagline: "Professional cleaning services in Dubai",
  description:
    "DXB Cleaning provides deep cleaning, move-in and move-out cleaning, and post-construction cleaning for apartments and villas across Dubai.",
  contact: {
    phone: "", // e.g. "+971 50 000 0000"
    whatsapp: "", // e.g. "971500000000" (country code + number, digits only)
    email: "", // e.g. "hello@your-domain.ae"
    address: "", // e.g. "Business Bay, Dubai, UAE"
    openingHours: "", // e.g. "Mon–Sat, 8am–8pm"
    licenceNumber: "", // trade licence number, shown on About when filled
  },

  /**
   * SERVICE-CONFIRMATION SWITCH — read before editing.
   *
   * Five services are written but NOT confirmed as offered, so their pages
   * are gated (`needsConfirmation: true` in content/pages/): they have no
   * route and appear in no sitemap, card, menu or booking dropdown.
   *
   *   "T1-8"  Home Cleaning        /cleaning-services-dubai/home-cleaning/
   *   "T2-6"  Sofa Cleaning        .../deep-cleaning/sofa-cleaning/
   *   "T2-7"  Mattress Cleaning    .../deep-cleaning/mattress-cleaning/
   *   "T2-8"  Carpet Cleaning      .../deep-cleaning/carpet-cleaning/
   *   "T2-9"  AC Duct Cleaning     .../deep-cleaning/ac-duct-cleaning/
   *
   * Only after the business confirms it offers a service, add its id here
   * (e.g. confirmedServiceIds: ["T1-8"]) and rebuild — that one change
   * publishes the page everywhere. Removing the id gates it again.
   */
  confirmedServiceIds: [],

  /**
   * Verified client reviews only — never invent entries. While this is
   * empty, /reviews/ shows an honest empty state, is noindex, and is left
   * out of the sitemap. Shape:
   *   { author: "Sara A.", area: "Dubai Marina",
   *     service: "Move-Out Cleaning", rating: 5,
   *     text: "…", date: "2027-01-15" }
   */
  reviews: [],
};

export const mainNav: NavItem[] = [
  { label: "Services", href: "/cleaning-services-dubai/" },
  { label: "Deep Cleaning", href: "/cleaning-services-dubai/deep-cleaning/" },
  { label: "Move-Out", href: "/cleaning-services-dubai/move-out-cleaning/" },
  { label: "Prices", href: "/cleaning-services-dubai/prices/" },
  { label: "Areas", href: "/cleaning-services-dubai/areas/" },
  { label: "Guides", href: "/cleaning-services-dubai/guides/" },
  { label: "About", href: "/about/" },
];

export const bookingHref = "/book-a-clean/";
