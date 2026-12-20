import Image from "next/image";
import Link from "next/link";
import {
  getAllPages,
  getAreas,
  getBookableServices,
  getBookingHref,
  getSite,
} from "@/lib/content";

/**
 * Site footer. Every link is derived from live pages in the repository,
 * so gated services can never appear here. Contact details render only
 * when the owner has filled them in.
 */
export function Footer() {
  const site = getSite();
  const { contact } = site;
  const services = getBookableServices();
  const areas = getAreas();
  const pricesPage = getAllPages().find((page) => page.kind === "price" && page.tier === 1);
  const hasContact = Boolean(
    contact.address ||
      contact.phone ||
      contact.whatsapp ||
      contact.email ||
      contact.openingHours,
  );

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label={`${site.name} home`}>
            <Image
              src="/images/logo-light.png"
              alt={`${site.name} logo`}
              width={324}
              height={151}
            />
          </Link>
          <p>{site.description}</p>
          {hasContact && (
            <ul className="footer-contact">
              {contact.address && <li>{contact.address}</li>}
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                </li>
              )}
              {contact.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
              {contact.openingHours && <li>{contact.openingHours}</li>}
            </ul>
          )}
        </div>

        <nav aria-label="Services">
          <h3>Services</h3>
          <ul>
            {services.map((page) => (
              <li key={page.id}>
                <Link href={page.path}>{page.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/cleaning-services-dubai/">All Cleaning Services</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Areas">
          <h3>Areas</h3>
          <ul>
            {areas.map((page) => (
              <li key={page.id}>
                <Link href={page.path}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3>Company</h3>
          <ul>
            <li>
              <Link href="/about/">About</Link>
            </li>
            <li>
              <Link href="/reviews/">Reviews</Link>
            </li>
            <li>
              <Link href="/cleaning-services-dubai/guides/">Guides</Link>
            </li>
            {pricesPage && (
              <li>
                <Link href={pricesPage.path}>{pricesPage.label}</Link>
              </li>
            )}
            <li>
              <Link href={getBookingHref()}>Book a Clean</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>Residential cleaning for Dubai apartments and villas.</p>
      </div>
    </footer>
  );
}
