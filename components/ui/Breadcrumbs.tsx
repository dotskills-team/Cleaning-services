import Link from "next/link";
import type { SitePage } from "@/lib/types";

/**
 * Visible breadcrumb trail: Home, then the page's ancestors, then the
 * current page. Pass `getBreadcrumbs(page)` from lib/content — it already
 * excludes gated pages, so this never links to one.
 */
export function Breadcrumbs({ trail }: { trail: SitePage[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {trail.map((page, index) => (
          <li key={page.id}>
            {index === trail.length - 1 ? (
              <span aria-current="page">{page.label}</span>
            ) : (
              <Link href={page.path}>{page.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
