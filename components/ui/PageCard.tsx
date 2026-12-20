import Image from "next/image";
import Link from "next/link";
import { getImage } from "@/lib/content";
import type { PageKind, SitePage } from "@/lib/types";

const KIND_LABEL: Record<PageKind, string> = {
  pillar: "All services",
  service: "Service",
  area: "Area",
  guide: "Guide",
  price: "Prices",
  support: "DXB Cleaning",
};

const KIND_CTA: Record<PageKind, string> = {
  pillar: "View services",
  service: "View service",
  area: "View area",
  guide: "Read guide",
  price: "View prices",
  support: "View page",
};

/**
 * One card, one link. Clean professional card: photo on top, category
 * label, title, short summary and a single text link row. The whole
 * card is one anchor — no nested interactive elements.
 */
export function PageCard({ page }: { page: SitePage }) {
  const image = getImage(page.image);
  return (
    <article className="page-card">
      <Link href={page.path} className="page-card-link">
        <span className="page-card-media">
          <Image
            src={image.src}
            alt=""
            width={640}
            height={400}
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          />
        </span>
        <span className="page-card-body">
          <span className="page-card-kind">{KIND_LABEL[page.kind]}</span>
          <h3 className="page-card-title">{page.label}</h3>
          <span className="page-card-summary">{page.summary}</span>
          <span className="page-card-cta" aria-hidden="true">
            {KIND_CTA[page.kind]}
            <span className="page-card-arrow">→</span>
          </span>
        </span>
      </Link>
    </article>
  );
}
