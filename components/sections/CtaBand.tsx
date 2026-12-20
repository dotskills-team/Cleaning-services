import Link from "next/link";
import { getBookingHref, getSite } from "@/lib/content";

/**
 * Closing call-to-action band. Contact buttons only appear when the owner
 * has filled those details in — nothing is invented here.
 */
export function CtaBand({
  heading = "Ready for a properly clean home?",
  text = "Tell us about your home and the service you need, and ask for the quote in writing before anything is booked. No obligation — decide once you have seen the scope and the price.",
}: {
  heading?: string;
  text?: string;
}) {
  const { phone, whatsapp } = getSite().contact;
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{heading}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link href={getBookingHref()} className="button button-light button-large">
            Book a Clean
          </Link>
          {whatsapp && (
            <a
              className="button button-outline-light button-large"
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Us
            </a>
          )}
          {phone && (
            <a
              className="button button-outline-light button-large"
              href={`tel:${phone.replace(/\s/g, "")}`}
            >
              Call {phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
