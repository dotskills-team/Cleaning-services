import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Safe inline-link parsing for content copy.
 *
 * Copy may contain markdown-style links: `[anchor text](/internal/path/)`.
 * Only internal paths (starting with "/", trailing slash, no protocol, no
 * "//", no "..") become real links. Anything else — external URLs,
 * javascript:, malformed markup — is rendered as plain text, exactly as
 * written. Copy is never injected as HTML.
 *
 * Usage (ContentPage, FAQ answers, lists):
 *   <p>{renderInlineLinks(paragraph)}</p>
 * For plain-text contexts (JSON-LD, word counts) use stripInlineLinks().
 */

export type InlineSegment =
  | { type: "text"; text: string }
  | { type: "link"; text: string; href: string };

const LINK_PATTERN = /\[([^\][\n]+)\]\(([^()\s]+)\)/g;

/** Internal path only: "/", or "/segment/.../" with safe characters. */
const INTERNAL_PATH = /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/;

export function isInternalPath(href: string): boolean {
  return INTERNAL_PATH.test(href);
}

export function parseInlineLinks(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [raw, anchor, href] = match;
    const index = match.index;
    if (!isInternalPath(href)) continue; // stays part of the plain text

    if (index > lastIndex) {
      segments.push({ type: "text", text: text.slice(lastIndex, index) });
    }
    segments.push({ type: "link", text: anchor, href });
    lastIndex = index + raw.length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: "text", text: text.slice(lastIndex) });
  }
  return segments;
}

/** Plain-text version with link markup removed (anchor text kept). */
export function stripInlineLinks(text: string): string {
  return parseInlineLinks(text)
    .map((segment) => segment.text)
    .join("");
}

/** Render copy with internal links as <Link>, everything else as text. */
export function renderInlineLinks(text: string): ReactNode[] {
  return parseInlineLinks(text).map((segment, index) =>
    segment.type === "link" ? (
      <Link key={index} href={segment.href}>
        {segment.text}
      </Link>
    ) : (
      segment.text
    ),
  );
}
