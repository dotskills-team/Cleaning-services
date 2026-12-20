import { getImage as resolveImage } from "@/content/images";
import { allPages } from "@/content/pages";
import { bookingHref, mainNav, site } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";
import type {
  ContentTable,
  NavItem,
  Review,
  SiteImage,
  SiteInfo,
  SitePage,
} from "@/lib/types";

/**
 * Content repository — the ONLY way components and routes access content.
 * Nothing outside lib/ may import @/content/*.
 *
 * Gated services: a page with `needsConfirmation: true` is not live until
 * its id is added to `confirmedServiceIds` in content/site.ts. Every
 * function below returns live pages only, so a gated page has no route,
 * no sitemap entry, and appears in no card, menu, breadcrumb, related
 * list or booking dropdown.
 *
 * Backend/CMS later: re-implement these functions to fetch from it
 * (returning the same shapes) and the rest of the site stays untouched.
 */

function isLive(page: SitePage): boolean {
  return (
    page.needsConfirmation !== true ||
    site.confirmedServiceIds.includes(page.id)
  );
}

const livePages: SitePage[] = allPages.filter(isLive);
const liveById = new Map(livePages.map((page) => [page.id, page]));
const gatedPaths = new Set(
  allPages.filter((page) => !isLive(page)).map((page) => page.path),
);

/** Brand, contact details, reviews and the resolved public URL. */
export function getSite(): SiteInfo {
  return { ...site, url: getSiteUrl() };
}

/** Main navigation, with any gated destinations removed. */
export function getMainNav(): NavItem[] {
  return mainNav.filter((item) => !gatedPaths.has(item.href));
}

export function getBookingHref(): string {
  return bookingHref;
}

/** Resolve a page's `image` key to its src/alt. */
export function getImage(key: string): SiteImage {
  return resolveImage(key);
}

/** All live pages (gated services excluded), in topical-map order. */
export function getAllPages(): SitePage[] {
  return livePages;
}

/** Live page by id, or undefined (also for gated ids). */
export function getPageById(id: string): SitePage | undefined {
  return liveById.get(id);
}

/** Live page by path, or undefined (gated paths resolve to undefined). */
export function getPageByPath(path: string): SitePage | undefined {
  const normalized = path.endsWith("/") ? path : `${path}/`;
  return livePages.find((page) => page.path === normalized);
}

/** Direct live children of a page, in topical-map order. */
export function getChildren(page: SitePage): SitePage[] {
  return livePages.filter((child) => child.parentId === page.id);
}

/** Related pages declared on a page record, live ones only. */
export function getRelated(page: SitePage): SitePage[] {
  return page.relatedIds
    .map((id) => liveById.get(id))
    .filter((related): related is SitePage => related !== undefined);
}

/**
 * Breadcrumb trail from the top ancestor down to (and including) a page.
 * Gated ancestors are skipped, so a breadcrumb never links to a gated page.
 */
export function getBreadcrumbs(page: SitePage): SitePage[] {
  const trail: SitePage[] = [page];
  let current = page;
  while (current.parentId) {
    const parent = allPages.find((candidate) => candidate.id === current.parentId);
    if (!parent) break;
    if (isLive(parent)) trail.unshift(parent);
    current = parent;
  }
  return trail;
}

/**
 * Services offered in the booking form: live Tier 1 services, in
 * topical-map order. Gated services (e.g. home cleaning) appear here
 * automatically once confirmed in content/site.ts.
 */
export function getBookableServices(): SitePage[] {
  return livePages.filter(
    (page) => page.tier === 1 && page.kind === "service",
  );
}

/** All live guides (Tier 1–3), excluding the guides index itself. */
export function getGuides(): SitePage[] {
  return livePages.filter((page) => page.kind === "guide");
}

/** Live area pages (the Tier 2 communities, not the areas index). */
export function getAreas(): SitePage[] {
  return livePages.filter((page) => page.tier === 2 && page.kind === "area");
}

/** A support page by id ("ABOUT", "REVIEWS", "GUIDES"), if live. */
export function getSupportPage(id: string): SitePage | undefined {
  const page = liveById.get(id);
  return page?.kind === "support" ? page : undefined;
}

/** Verified reviews from content/site.ts (empty until real ones exist). */
export function getReviews(): Review[] {
  return site.reviews;
}

/**
 * The page's price table, or null when there is nothing to show.
 * Templates must render the table only when this returns non-null, so
 * empty `rows: []` placeholders never reach the page.
 */
export function getPriceTable(page: SitePage): ContentTable | null {
  return page.priceTable && page.priceTable.rows.length > 0
    ? page.priceTable
    : null;
}
