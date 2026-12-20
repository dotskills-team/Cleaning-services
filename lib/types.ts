/**
 * Shared data model for the whole site.
 *
 * Every page is one `SitePage` record in `content/pages/`. Components and
 * routes never import those files directly — they go through the repository
 * in `lib/content.ts`, so a future CMS/backend only has to return this same
 * shape and nothing else changes.
 */

export type PageKind =
  | "pillar"
  | "service"
  | "area"
  | "guide"
  | "price"
  | "support";

export interface Faq {
  question: string;
  /** May contain inline links: `[anchor text](/some/internal/path/)`. */
  answer: string;
}

/**
 * A table inside a content section, or a price table on a price page.
 * `rows` is a list of rows; each row is a list of cell strings in the same
 * order as `headers`. A price table with `rows: []` is never rendered —
 * it appears automatically once real prices are added (see README).
 */
export interface ContentTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ContentSection {
  heading: string;
  /** 1–4 paragraphs. Inline links allowed (internal paths only). */
  paragraphs: string[];
  /** Optional bullet list. Inline links allowed. */
  list?: string[];
  /** Optional table rendered after the paragraphs/list. */
  table?: ContentTable;
}

export interface SitePage {
  /** Stable id from the topical map, e.g. "T1-1". */
  id: string;
  /** Full path, always with a trailing slash, e.g. "/cleaning-services-dubai/deep-cleaning/". */
  path: string;
  kind: PageKind;
  tier: 0 | 1 | 2 | 3;
  /** Short label used in cards, menus and breadcrumbs. */
  label: string;
  /** H1 of the page. */
  title: string;
  /** Optional exact <title> tag (spec title for the pillar). */
  titleTag?: string;
  /** Primary target keyword from the topical map. */
  keyword: string;
  /** Meta description (120–160 characters, unique per page). */
  description: string;
  /** One-line summary used on cards. */
  summary: string;
  /** Opening paragraphs (unique per page). Inline links allowed. */
  intro: string[];
  /** Key points shown as a tick list. */
  highlights: string[];
  /** "What's included" / checklist items, where relevant. */
  checklist?: string[];
  /** Structured body sections (unique per page). */
  sections: ContentSection[];
  faqs: Faq[];
  /** Id of the logical parent page, for breadcrumbs and "back to" links. */
  parentId?: string;
  /** Ids of related pages shown at the bottom. Must not include gated ids. */
  relatedIds: string[];
  /** Key into content/images.ts (resolve with `getImage()` from lib/content). */
  image: string;
  /**
   * True while the business still has to confirm it offers this service.
   * Gated pages are excluded from routes, sitemap, nav, cards and the
   * booking form until their id is added to `confirmedServiceIds` in
   * content/site.ts.
   */
  needsConfirmation?: boolean;
  /** ISO date the page copy was last reviewed, e.g. "2026-12-20". */
  updatedAt: string;
  /**
   * Price table — price pages only. Keep `rows: []` until the client
   * supplies real prices; the table renders only when rows is non-empty.
   */
  priceTable?: ContentTable;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteImage {
  src: string;
  alt: string;
}

/**
 * Contact details. Anything left as an empty string is simply not shown
 * anywhere on the site — no placeholder numbers are ever rendered.
 */
export interface ContactDetails {
  /** Display format, e.g. "+971 50 000 0000". */
  phone: string;
  /** Digits only with country code, e.g. "971500000000" (used for wa.me). */
  whatsapp: string;
  email: string;
  address: string;
  openingHours: string;
  /** Trade licence number, shown on About when filled. */
  licenceNumber: string;
}

/** A genuine, verified client review. Never invent entries. */
export interface Review {
  author: string;
  /** Community in Dubai, e.g. "Dubai Marina". */
  area?: string;
  /** Service booked, e.g. "Move-Out Cleaning". */
  service?: string;
  /** 1–5, only if the client actually gave a rating. */
  rating?: number;
  text: string;
  /** ISO date the review was received, e.g. "2027-01-15". */
  date: string;
}

/** Brand + contact configuration as stored in content/site.ts. */
export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  contact: ContactDetails;
  /**
   * The service-confirmation switch. Ids of `needsConfirmation` pages that
   * the business has confirmed it offers. Empty = all gated pages stay
   * offline. Adding an id (e.g. "T1-8") publishes that page everywhere:
   * route, sitemap, cards, nav and booking dropdown.
   */
  confirmedServiceIds: string[];
  /** Verified reviews only. Empty = honest empty state + noindex. */
  reviews: Review[];
}

/** Site config plus the resolved public URL (from NEXT_PUBLIC_SITE_URL). */
export interface SiteInfo extends SiteConfig {
  /** Origin with no trailing slash, e.g. "https://www.example.com". */
  url: string;
}
