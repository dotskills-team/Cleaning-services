import type { MetadataRoute } from "next";
import { getAllPages, getBookingHref, getReviews } from "@/lib/content";
import { absoluteUrl } from "@/lib/site-url";
import type { SitePage } from "@/lib/types";

/**
 * Sitemap: live pages only (gated services are excluded by the
 * repository), each with lastModified from its `updatedAt`.
 *
 * Priorities: home 1.0, pillar 0.95, Tier 1 0.85, booking 0.8,
 * Tier 2 0.7, Tier 3 guides 0.6, support 0.5.
 * /reviews/ is left out while there are no verified reviews (it is also
 * noindex then); it joins at 0.5 automatically once reviews exist.
 */
function priorityFor(page: SitePage): number {
  if (page.kind === "support") return 0.5;
  if (page.tier === 0) return 0.95;
  if (page.tier === 1) return 0.85;
  if (page.tier === 2) return 0.7;
  return 0.6;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getAllPages();
  const hasReviews = getReviews().length > 0;
  const latestUpdate = pages.reduce(
    (latest, page) => (page.updatedAt > latest ? page.updatedAt : latest),
    "",
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: latestUpdate || undefined,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl(getBookingHref()),
      lastModified: latestUpdate || undefined,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const contentRoutes: MetadataRoute.Sitemap = pages
    .filter((page) => page.id !== "REVIEWS" || hasReviews)
    .map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: page.updatedAt,
      changeFrequency: "monthly" as const,
      priority: priorityFor(page),
    }));

  return [...staticRoutes, ...contentRoutes];
}
