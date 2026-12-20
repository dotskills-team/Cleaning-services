/**
 * Public site URL — the single place the domain is resolved.
 *
 * Set NEXT_PUBLIC_SITE_URL to the real domain (no trailing slash needed),
 * e.g. NEXT_PUBLIC_SITE_URL=https://www.dxb-cleaning.ae
 *
 * Without it, local development falls back to a `.example` placeholder so
 * canonicals/sitemap still render. A production build refuses to ship
 * with that placeholder (it would publish wrong canonical URLs), unless
 * ALLOW_PLACEHOLDER_DOMAIN=1 is set deliberately, e.g. for a preview.
 */

const PLACEHOLDER_URL = "https://www.dxb-cleaning.example";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const raw = configured ? configured : PLACEHOLDER_URL;

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL is not a valid URL: "${raw}". ` +
        `Set it to the site's public origin, e.g. https://www.dxb-cleaning.ae`,
    );
  }

  const origin = url.origin;
  const isPlaceholder = url.hostname.endsWith(".example");
  if (
    isPlaceholder &&
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_PLACEHOLDER_DOMAIN !== "1"
  ) {
    throw new Error(
      "Refusing to build for production with the placeholder domain " +
        `(${origin}). Set NEXT_PUBLIC_SITE_URL to the real domain, or set ` +
        "ALLOW_PLACEHOLDER_DOMAIN=1 if this build is only a preview.",
    );
  }

  return origin;
}

/** Absolute URL for an internal path (path must start with "/"). */
export function absoluteUrl(path: string): string {
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
