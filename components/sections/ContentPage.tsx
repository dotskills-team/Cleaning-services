import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  getAreas,
  getBookingHref,
  getBreadcrumbs,
  getChildren,
  getGuides,
  getImage,
  getPriceTable,
  getRelated,
  getSite,
} from "@/lib/content";
import { renderInlineLinks } from "@/lib/inline-links";
import { formatUpdatedAt, getEditorialLine } from "@/lib/seo";
import type { ContentSection, ContentTable, PageKind, SitePage } from "@/lib/types";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageCard } from "@/components/ui/PageCard";
import { CtaBand } from "./CtaBand";

/**
 * Content page template with a distinct-but-consistent layout per page
 * kind, so a guide does not look like a price page and an area page does
 * not look like a service page:
 *
 *  - pillar  navy hero, highlight strip, service selector cards up front
 *  - service tinted split hero, at-a-glance panel, checklist panel, aside
 *  - area    navy copy panel beside the photo, local-notes list, area nav
 *  - guide   centred editorial column, short-answer callout, no sales aside
 *  - price   reversed split hero, factor tiles, table-forward article
 *  - support quiet split hero, single readable column
 *
 * Shared pieces (breadcrumbs, editorial line, sections with inline links,
 * tables, children/related cards, FAQ, CTA) render the same everywhere.
 */

/** Secondary in-article photos, rotated by page id so pages differ. */
const SECONDARY_IMAGES = [
  "secondary-window-cleaning",
  "secondary-disinfecting",
  "secondary-bathroom",
  "secondary-kitchen",
  "secondary-bedroom",
  "secondary-living",
  "secondary-villa-terrace",
  "secondary-dining",
  "secondary-kitchen-island",
  "secondary-supplies",
] as const;

function secondaryImage(page: SitePage) {
  const seed = [...page.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  let key: string = SECONDARY_IMAGES[seed % SECONDARY_IMAGES.length];
  if (key === page.image) {
    key = SECONDARY_IMAGES[(seed + 1) % SECONDARY_IMAGES.length];
  }
  return getImage(key);
}

function slugify(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function EditorialLine({ page }: { page: SitePage }) {
  const line = getEditorialLine(page);
  return (
    <p className="editorial-line">
      Last updated{" "}
      <time dateTime={line.updatedAt}>{formatUpdatedAt(line.updatedAt)}</time>
      {" · "}
      {line.author}
    </p>
  );
}

function DataTable({ table }: { table: ContentTable }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        {table.caption && <caption>{table.caption}</caption>}
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} scope="row">
                    {renderInlineLinks(cell)}
                  </th>
                ) : (
                  <td key={cellIndex}>{renderInlineLinks(cell)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionBlock({ section }: { section: ContentSection }) {
  return (
    <section className="prose-section">
      <h2 id={slugify(section.heading)}>{section.heading}</h2>
      {section.paragraphs.map((paragraph, index) => (
        <p key={index}>{renderInlineLinks(paragraph)}</p>
      ))}
      {section.list && section.list.length > 0 && (
        <ul className="prose-list">
          {section.list.map((item) => (
            <li key={item}>{renderInlineLinks(item)}</li>
          ))}
        </ul>
      )}
      {section.table && <DataTable table={section.table} />}
    </section>
  );
}

function Highlights({ page }: { page: SitePage }) {
  if (page.highlights.length === 0) return null;
  const items = page.highlights.map((item) => (
    <li key={item}>{renderInlineLinks(item)}</li>
  ));

  switch (page.kind) {
    case "pillar":
      return (
        <div className="highlight-strip">
          <div className="container">
            <ul>{items}</ul>
          </div>
        </div>
      );
    case "price":
      return (
        <div className="container">
          <ul className="factor-tiles">{items}</ul>
        </div>
      );
    case "guide":
      return (
        <div className="short-answer">
          <h2>The short answer</h2>
          <ul className="tick-list">{items}</ul>
        </div>
      );
    case "area":
      return (
        <>
          <h2>Good to know locally</h2>
          <ul className="tick-list">{items}</ul>
        </>
      );
    case "service":
      return (
        <div className="glance-panel">
          <h2>At a glance</h2>
          <ul className="tick-list tick-list-two">{items}</ul>
        </div>
      );
    default:
      return <ul className="tick-list">{items}</ul>;
  }
}

function Checklist({ page }: { page: SitePage }) {
  if (!page.checklist || page.checklist.length === 0) return null;
  return (
    <div className="checklist-panel">
      <h2>What&apos;s included</h2>
      <ul className="checklist">
        {page.checklist.map((item) => (
          <li key={item}>{renderInlineLinks(item)}</li>
        ))}
      </ul>
      <p className="checklist-note">
        Homes differ, so confirm the final checklist for your property when
        you book.
      </p>
    </div>
  );
}

const CHILDREN_HEADING: Partial<Record<PageKind, { heading: string; text: string }>> = {
  pillar: {
    heading: "Choose your clean",
    text: "Pick the service that matches the job — each page explains the scope, the checklist and what affects the quote.",
  },
  service: {
    heading: "Explore in detail",
    text: "The specific versions of this service, explained one by one.",
  },
  area: {
    heading: "Communities we cover",
    text: "Local pages for each community, with the building access and property details that shape a clean there.",
  },
  price: {
    heading: "Prices by service",
    text: "How each service is priced, and the factors that move the quote.",
  },
};

function CardSection({
  heading,
  text,
  pages,
  tinted,
}: {
  heading: string;
  text?: string;
  pages: SitePage[];
  tinted?: boolean;
}) {
  if (pages.length === 0) return null;
  return (
    <section className={tinted ? "section section-tinted" : "section"}>
      <div className="container">
        <div className="section-heading">
          <h2>{heading}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="card-grid">
          {pages.map((child) => (
            <PageCard key={child.id} page={child} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingAside({ page }: { page: SitePage }) {
  const { phone } = getSite().contact;
  const heading =
    page.kind === "area"
      ? `Book cleaning in ${page.label}`
      : page.kind === "price"
        ? "Ask for your quote"
        : `Book ${page.label}`;
  return (
    <div className="aside-card aside-booking">
      <h2>{heading}</h2>
      <p>
        Tell us about your home — community, property type, bedrooms — and
        ask for the quote in writing before anything is booked.
      </p>
      <Link href={getBookingHref()} className="button button-primary">
        Book a Clean
      </Link>
      {phone && (
        <a className="button button-ghost" href={`tel:${phone.replace(/\s/g, "")}`}>
          Call {phone}
        </a>
      )}
    </div>
  );
}

function Aside({ page }: { page: SitePage }) {
  const showToc = page.sections.length >= 3;
  const otherAreas =
    page.kind === "area" ? getAreas().filter((area) => area.id !== page.id) : [];
  return (
    <aside className="content-aside">
      <BookingAside page={page} />
      {showToc && (
        <nav className="aside-card" aria-label="On this page">
          <h2>On this page</h2>
          <ul className="aside-links">
            {page.sections.map((section) => (
              <li key={section.heading}>
                <a href={`#${slugify(section.heading)}`}>{section.heading}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {otherAreas.length > 0 && (
        <nav className="aside-card" aria-label="Other areas">
          <h2>Other areas</h2>
          <ul className="aside-links">
            {otherAreas.map((area) => (
              <li key={area.id}>
                <Link href={area.path}>{area.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  );
}

function Hero({ page }: { page: SitePage }) {
  const image = getImage(page.image);
  const bookingHref = getBookingHref();
  const actions = (
    <div className="page-hero-actions">
      <Link href={bookingHref} className="button button-primary button-large">
        Book a Clean
      </Link>
      {page.kind !== "price" && (
        <Link
          href="/cleaning-services-dubai/prices/"
          className="button button-secondary button-large"
        >
          How Pricing Works
        </Link>
      )}
    </div>
  );

  if (page.kind === "guide") {
    return (
      <section className="page-hero page-hero--guide">
        <div className="container narrow">
          <Breadcrumbs trail={getBreadcrumbs(page)} />
          <p className="eyebrow">Guide</p>
          <h1>{page.title}</h1>
          <p className="page-hero-summary">{page.summary}</p>
          <EditorialLine page={page} />
          <figure className="guide-hero-media">
            <Image
              src={image.src}
              alt={image.alt}
              width={1200}
              height={560}
              priority
              sizes="(max-width: 900px) 100vw, 820px"
            />
          </figure>
        </div>
      </section>
    );
  }

  return (
    <section className={`page-hero page-hero--${page.kind}`}>
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          <Breadcrumbs trail={getBreadcrumbs(page)} />
          <h1>{page.title}</h1>
          <p className="page-hero-summary">{page.summary}</p>
          <EditorialLine page={page} />
          {actions}
        </div>
        <div className="page-hero-media">
          <Image
            src={image.src}
            alt={image.alt}
            width={960}
            height={720}
            priority
            sizes="(max-width: 900px) 100vw, 46vw"
          />
        </div>
      </div>
    </section>
  );
}

export function ContentPage({ page }: { page: SitePage }) {
  const children = getChildren(page);
  const related = getRelated(page);
  const priceTable = getPriceTable(page);
  const isGuidesIndex = page.id === "GUIDES";
  const licenceNumber = getSite().contact.licenceNumber;
  const singleColumn = page.kind === "guide" || page.kind === "support";
  const figure = secondaryImage(page);
  // Break up long articles with one photo; guides get it earlier.
  const figureAfter = page.kind === "guide" ? 0 : 1;

  const article: ReactNode = (
    <article className="prose">
      {page.intro.map((paragraph, index) => (
        <p key={index} className={index === 0 ? "lead" : undefined}>
          {renderInlineLinks(paragraph)}
        </p>
      ))}

      {page.kind !== "pillar" && page.kind !== "price" && (
        <Highlights page={page} />
      )}

      {priceTable && <DataTable table={priceTable} />}

      <Checklist page={page} />

      {page.sections.map((section, index) => (
        <div key={section.heading}>
          <SectionBlock section={section} />
          {index === figureAfter && page.sections.length > 2 && (
            <figure className="article-figure">
              <Image
                src={figure.src}
                alt={figure.alt}
                width={960}
                height={600}
                sizes="(max-width: 900px) 100vw, 760px"
              />
            </figure>
          )}
        </div>
      ))}

      {page.id === "ABOUT" && licenceNumber && (
        <p>Trade licence number: {licenceNumber}</p>
      )}
    </article>
  );

  const childrenHeading = CHILDREN_HEADING[page.kind];

  return (
    <>
      <Hero page={page} />

      {(page.kind === "pillar" || page.kind === "price") && (
        <Highlights page={page} />
      )}

      {page.kind === "pillar" && childrenHeading && (
        <CardSection
          heading={childrenHeading.heading}
          text={childrenHeading.text}
          pages={children}
        />
      )}

      <section className="section">
        {singleColumn ? (
          <div className="container narrow">{article}</div>
        ) : (
          <div className="container content-layout">
            {article}
            <Aside page={page} />
          </div>
        )}
      </section>

      {isGuidesIndex && (
        <CardSection
          heading="All guides"
          text="Short, practical answers — no sales talk."
          pages={getGuides()}
          tinted
        />
      )}

      {page.kind !== "pillar" && childrenHeading && (
        <CardSection
          heading={childrenHeading.heading}
          text={childrenHeading.text}
          pages={children}
          tinted
        />
      )}

      <CardSection
        heading={page.kind === "guide" ? "Keep reading" : "You may also need"}
        pages={related}
        tinted={page.kind === "pillar"}
      />

      {page.faqs.length > 0 && (
        <section className="section">
          <div className="container narrow">
            <div className="section-heading">
              <p className="eyebrow">FAQ</p>
              <h2>Frequently asked questions</h2>
            </div>
            <FaqAccordion faqs={page.faqs} />
          </div>
        </section>
      )}

      <CtaBand
        heading={
          page.kind === "guide"
            ? "Still deciding? Talk it through."
            : undefined
        }
      />
    </>
  );
}
