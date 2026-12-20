import type { Metadata } from "next";
import { getImage, getSite } from "@/lib/content";
import { stripInlineLinks } from "@/lib/inline-links";
import { absoluteUrl } from "@/lib/site-url";
import type { SitePage } from "@/lib/types";

export { absoluteUrl };

/** Attribution shown with the last-updated line on content pages. */
export const EDITORIAL_TEAM = "DXB Cleaning editorial team";

/** "2026-12-20" -> "20 December 2026" (British format). */
export function formatUpdatedAt(updatedAt: string): string {
  const date = new Date(`${updatedAt}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return updatedAt;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Data for the visible byline on a content page, e.g.
 * "Last updated 20 December 2026 · DXB Cleaning editorial team".
 * Templates render `label`, with `updatedAt` in a <time dateTime> element.
 */
export function getEditorialLine(page: SitePage): {
  author: string;
  updatedAt: string;
  label: string;
} {
  return {
    author: EDITORIAL_TEAM,
    updatedAt: page.updatedAt,
    label: `Last updated ${formatUpdatedAt(page.updatedAt)} · ${EDITORIAL_TEAM}`,
  };
}

/**
 * Title tag for a page: the pillar keeps its spec title as-is, titles that
 * already name the brand are left alone, everything else gets
 * " | DXB Cleaning" appended.
 */
export function pageTitle(page: SitePage): string {
  const { name } = getSite();
  if (page.titleTag) return page.titleTag;
  if (page.kind === "pillar" || page.title.includes(name)) return page.title;
  return `${page.title} | ${name}`;
}

interface PageMetadataOptions {
  /** Set for pages that must stay out of search until they have content. */
  noindex?: boolean;
}

/** Full metadata for a content page: canonical, OpenGraph, Twitter. */
export function pageMetadata(
  page: SitePage,
  options: PageMetadataOptions = {},
): Metadata {
  const site = getSite();
  const image = getImage(page.image);
  const title = pageTitle(page);
  const description = stripInlineLinks(page.description);
  const isGuide = page.kind === "guide";

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: page.path },
    ...(options.noindex
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: {
      title,
      description,
      url: page.path,
      siteName: site.name,
      locale: "en_AE",
      images: [{ url: image.src, alt: image.alt }],
      ...(isGuide
        ? {
            type: "article" as const,
            modifiedTime: page.updatedAt,
            authors: [EDITORIAL_TEAM],
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.src],
    },
  };
}

interface StaticPageMetadataInput {
  title: string;
  description: string;
  path: string;
  /** Key into the image registry, for the OpenGraph/Twitter image. */
  imageKey: string;
  noindex?: boolean;
}

/** Metadata for hand-written routes (homepage, book-a-clean, …). */
export function staticPageMetadata(input: StaticPageMetadataInput): Metadata {
  const site = getSite();
  const image = getImage(input.imageKey);

  return {
    title: { absolute: input.title },
    description: input.description,
    alternates: { canonical: input.path },
    ...(input.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: input.title,
      description: input.description,
      url: input.path,
      siteName: site.name,
      locale: "en_AE",
      type: "website",
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image.src],
    },
  };
}
