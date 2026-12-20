import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import {
  getBookableServices,
  getBookingHref,
  getSite,
} from "@/lib/content";
import { staticPageMetadata } from "@/lib/seo";

export const metadata: Metadata = staticPageMetadata({
  title: "Book a Clean | DXB Cleaning",
  description:
    "Request a written quote for deep cleaning, move-in or move-out cleaning in Dubai. Tell us about your home and the service you need.",
  path: getBookingHref(),
  imageKey: "hero",
});

export default function BookPage() {
  const site = getSite();
  const services = getBookableServices().map((service) => ({
    id: service.id,
    label: service.label,
  }));

  return (
    <section className="section booking-section">
      <div className="container booking-grid">
        <div>
          <p className="eyebrow">Book a clean</p>
          <h1>Ask for a written quote</h1>
          <p className="lead">
            Tell us about your home and what you need. Your quote is built
            on the size of the property, its condition and the scope you
            choose — ask us to confirm the details, timing and price in
            writing before you decide.
          </p>
          <ul className="tick-list">
            <li>Ask for a written quote before anything is booked</li>
            <li>Ask for the scope to be agreed room by room, so you know what is included</li>
            <li>
              Availability depends on the schedule — confirm your preferred
              date when booking
            </li>
            <li>
              Anything specific — pets, products, access, deadlines — note
              it in the form and ask us to confirm what we can do
            </li>
          </ul>
        </div>
        <Suspense>
          <EnquiryForm
            siteName={site.name}
            services={services}
            contact={{
              phone: site.contact.phone,
              whatsapp: site.contact.whatsapp,
              email: site.contact.email,
            }}
          />
        </Suspense>
      </div>
    </section>
  );
}
