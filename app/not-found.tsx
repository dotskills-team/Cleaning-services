import type { Metadata } from "next";
import Link from "next/link";
import { getBookingHref, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: `Page Not Found | ${getSite().name}` },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow center">
        <p className="eyebrow">404</p>
        <h1>This page could not be found</h1>
        <p className="lead">
          The page may have moved, or the service may not be one we
          currently offer. Start from our services overview, or request a
          quote and tell us what you need.
        </p>
        <div className="page-hero-actions center-actions">
          <Link
            href="/cleaning-services-dubai/"
            className="button button-primary"
          >
            View Services
          </Link>
          <Link href={getBookingHref()} className="button button-secondary">
            Book a Clean
          </Link>
          <Link href="/" className="button button-secondary">
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
