import { getBreadcrumbs, getImage, getSite } from "@/lib/content";
import { stripInlineLinks } from "@/lib/inline-links";
import { EDITORIAL_TEAM } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";
import type { Faq, SitePage } from "@/lib/types";

/**
 * JSON-LD builders. Rules:
 * - Only fields with real values are emitted — empty contact details
 *   produce no telephone/email/address keys at all.
 * - FAQ schema text matches the visible FAQ text (link markup stripped).
 * - Render through <JsonLd>, which escapes the JSON for safe embedding.
 */

export type JsonLdData = Record<string, unknown>;

/** Escape JSON for embedding in a <script> tag ("<" can close the tag). */
export function serializeJsonLd(data: JsonLdData): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

function businessId(): string {
  return absoluteUrl("/#localbusiness");
}

/** LocalBusiness for the site — rendered once in the root layout. */
export function localBusinessSchema(): JsonLdData {
  const site = getSite();
  const { contact } = site;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId(),
    name: site.name,
    description: site.description,
    slogan: site.tagline,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/logo.png"),
    areaServed: { "@type": "City", name: "Dubai" },
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: contact.address,
          },
        }
      : {}),
    ...(contact.openingHours
      ? { openingHours: contact.openingHours }
      : {}),
  };
}

/** WebSite schema — rendered once in the root layout. */
export function websiteSchema(): JsonLdData {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.name,
    description: site.description,
    url: absoluteUrl("/"),
    inLanguage: "en-AE",
    publisher: { "@id": businessId() },
  };
}

/** BreadcrumbList matching the visible breadcrumb trail (Home first). */
export function breadcrumbSchema(page: SitePage): JsonLdData {
  const trail = getBreadcrumbs(page);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      ...trail.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.label,
        item: absoluteUrl(item.path),
      })),
    ],
  };
}

/** Service schema for service and price pages (and pillar/area pages). */
export function serviceSchema(page: SitePage): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(page.path)}#service`,
    name: page.title,
    description: stripInlineLinks(page.description),
    serviceType: page.label,
    areaServed: { "@type": "City", name: "Dubai" },
    provider: { "@id": businessId() },
    url: absoluteUrl(page.path),
  };
}

/** Article schema for guides, with editorial attribution + review date. */
export function articleSchema(page: SitePage): JsonLdData {
  const image = getImage(page.image);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(page.path)}#article`,
    headline: page.title,
    description: stripInlineLinks(page.description),
    image: absoluteUrl(image.src),
    dateModified: page.updatedAt,
    author: { "@type": "Organization", name: EDITORIAL_TEAM },
    publisher: { "@id": businessId() },
    mainEntityOfPage: absoluteUrl(page.path),
    inLanguage: "en-AE",
  };
}

/**
 * FAQPage schema for a set of visible FAQs. Use on any page that renders
 * those FAQs (content pages via pageSchema, homepage directly).
 */
export function faqPageSchema(faqs: Faq[]): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: stripInlineLinks(faq.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: stripInlineLinks(faq.answer),
      },
    })),
  };
}

/** All schemas for a content page: breadcrumbs + type schema + FAQs. */
export function pageSchema(page: SitePage): JsonLdData[] {
  const schemas: JsonLdData[] = [breadcrumbSchema(page)];

  if (
    page.kind === "service" ||
    page.kind === "price" ||
    page.kind === "pillar" ||
    page.kind === "area"
  ) {
    schemas.push(serviceSchema(page));
  } else if (page.kind === "guide") {
    schemas.push(articleSchema(page));
  }

  if (page.faqs.length > 0) {
    schemas.push(faqPageSchema(page.faqs));
  }

  return schemas;
}
