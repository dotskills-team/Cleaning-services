import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { HeroBookingBar } from "@/components/sections/HeroBookingBar";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageCard } from "@/components/ui/PageCard";
import {
  getAllPages,
  getAreas,
  getBookableServices,
  getBookingHref,
  getGuides,
  getImage,
  getSite,
} from "@/lib/content";
import { staticPageMetadata } from "@/lib/seo";
import { faqPageSchema } from "@/lib/structured-data";
import type { Faq } from "@/lib/types";

const site = getSite();

// export const metadata: Metadata = staticPageMetadata({
//   title: `${site.name} | ${site.tagline}`,
//   description: site.description,
//   path: "/",
//   imageKey: "hero",
// });
// export const metadata: Metadata = staticPageMetadata({
//   title: `${site.name} | ${site.tagline}`,
//   description: site.description,
//   path: "/",
//   imageKey: "hero",
// });
// export const metadata: Metadata = staticPageMetadata({
//   title: `${site.name} | ${site.tagline}`,
//   description: site.description,
//   path: "/",
//   imageKey: "hero",
// });
export const metadata: Metadata = staticPageMetadata({
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  path: "/",
  imageKey: "hero",
});

const steps = [
  {
    title: "Tell us about your home",
    text: "Community, property type and bedrooms, plus the service you need. Photos of the kitchen and bathrooms help make the quote accurate.",
  },
  {
    title: "Agree the scope and price",
    text: "Ask for the quote in writing, with the checklist for your home, before anything is booked. If something is unclear, ask before the visit — not during it.",
  },
  {
    title: "Sort access in advance",
    text: "Many Dubai buildings need a move or service permit, parking arranged, or security notified. Confirm what your building requires so the team is not turned away at the gate.",
  },
  {
    title: "Working to the agreed checklist",
    text: "Ask the team to work through the agreed list room by room, and ask whether a final walkthrough together is possible before they leave.",
  },
];

const pricingFactors = [
  {
    title: "Size of the home",
    text: "Bedrooms and bathrooms drive the hours more than anything else. A studio and a five-bedroom villa are different jobs.",
  },
  {
    title: "Furnished or empty",
    text: "Empty homes are faster to clean deeply; furnished ones need care around belongings and more detailed work.",
  },
  {
    title: "Condition",
    text: "Built-up grease, limescale, dust in the tracks and bathroom mould all add time. Honest photos upfront keep the quote honest.",
  },
  {
    title: "The service itself",
    text: "A move-out clean matched to a landlord inspection is scoped differently from a deep clean of a lived-in home.",
  },
];

const homeFaqs: Faq[] = [
  {
    question: "Which homes does DXB Cleaning clean?",
    answer:
      "Apartments, townhouses and villas across Dubai — residential homes only. We do not take office contracts, pest control or maid staffing, so the checklists stay built around homes. See [all cleaning services](/cleaning-services-dubai/) for the full list.",
  },
  {
    question: "How do I get a price?",
    answer:
      "Send your community, property type, bedroom count and the service you need through the [booking page](/book-a-clean/), and ask for the quote in writing before you confirm. There is no single flat price — [how pricing works](/cleaning-services-dubai/prices/) explains the factors behind every quote.",
  },
  {
    question: "Do I need to provide equipment or products?",
    answer:
      "Ask us to confirm what the team brings for your service when you book, and tell us about any surfaces or products you want treated in a particular way — marble, wood and delicate finishes are worth flagging in advance.",
  },
  {
    question: "How far ahead should I book?",
    answer:
      "Availability depends on the schedule, so earlier is better — especially around month-end moves, when move-out and move-in cleans cluster. Tell us your deadline and ask us to confirm what is possible when you book.",
  },
  {
    question: "What should I check before the team arrives?",
    answer:
      "Building access is the big one in Dubai: service permits, parking and security notification vary by community. Our [guides](/cleaning-services-dubai/guides/) cover the checks that prevent a wasted visit.",
  },
];

export default function HomePage() {
  const services = getBookableServices();
  const areas = getAreas();
  const allGuides = getGuides();
  const guides = allGuides.slice(0, 3);
  const pillar = getAllPages().find((page) => page.kind === "pillar");
  const pricesPage = getAllPages().find(
    (page) => page.kind === "price" && page.tier === 1,
  );
  const heroImage = getImage("hero-banner");
  const skylineImage = getImage("home-areas");
  const villaImage = getImage("home-villa");
  const bookingHref = getBookingHref();

  return (
    <>
      <JsonLd data={faqPageSchema(homeFaqs)} />

      {/* ---------- Hero banner ---------- */}
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <Image
            src={heroImage.src}
            alt=""
            width={1920}
            height={1080}
            priority
            sizes="100vw"
          />
        </div>
        <div className="container hero-inner">
          <p className="hero-eyebrow">
            {site.name} · Residential cleaning in Dubai
          </p>
          <h1>Professional Cleaning Services in Dubai</h1>
          <p className="hero-lead">
            Deep cleaning, move-in and move-out cleaning, and
            post-construction cleaning for Dubai apartments and villas —
            with a checklist and the total in writing before you book.
          </p>
          <div className="hero-actions">
            <Link href={bookingHref} className="button button-sky button-large">
              Book a Clean
            </Link>
            {pillar && (
              <Link
                href={pillar.path}
                className="button button-outline-light button-large"
              >
                Explore Services
              </Link>
            )}
          </div>
          <HeroBookingBar
            services={services.map((service) => ({
              id: service.id,
              label: service.label,
            }))}
            areas={areas.map((area) => ({
              id: area.id,
              label: area.label,
            }))}
            bookingHref={bookingHref}
          />
          <ul className="hero-trust">
            <li>Residential homes only</li>
            <li>{areas.length} Dubai communities covered</li>
            <li>Written quote before you book</li>
          </ul>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Services</p>
            <h2>Cleaning for the moments that matter</h2>
            <p>
              Moving in, moving out, after building work, or a home that is
              simply due a reset — start with the clean that matches the job.
            </p>
          </div>
          <div className="card-grid">
            {services.map((service) => (
              <PageCard key={service.id} page={service} />
            ))}
          </div>
          {pillar && (
            <p className="section-more">
              Not sure which one you need?{" "}
              <Link href={pillar.path} className="text-link">
                Compare all cleaning services in Dubai
              </Link>{" "}
              side by side.
            </p>
          )}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">How it works</p>
            <h2>From first message to a finished clean</h2>
            <p>
              Ask for the scope and price in writing before anyone picks up a
              cloth, so you can check what is included.
            </p>
          </div>
          <ol className="steps steps-row">
            {steps.map((step, index) => (
              <li key={step.title} className="step-card">
                <span className="step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Dubai conditions ---------- */}
      <section className="section">
        <div className="container split">
          <div className="split-media">
            <Image
              src={skylineImage.src}
              alt={skylineImage.alt}
              width={900}
              height={680}
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </div>
          <div>
            <p className="eyebrow">Built for Dubai</p>
            <h2>Sand, limescale and humidity leave their mark</h2>
            <p className="lead">
              A Dubai home collects things a generic checklist misses: fine
              sand in window and balcony-door tracks, limescale on shower
              glass from hard water, dust settling on high ledges between
              cleans, and mould creeping into bathroom corners where the
              humidity never quite leaves.
            </p>
            <p>
              That is why the scope matters more than the label. When you
              book, say what you are seeing — tracks that grind, glass that
              will not clear, a bathroom that smells musty — and ask for
              those items on the checklist by name.
            </p>
            <Link
              href="/cleaning-services-dubai/guides/"
              className="text-link"
            >
              Read the Dubai home-care guides{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Areas ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow">Areas</p>
              <h2>Cleaning across Dubai&apos;s communities</h2>
              <p className="lead">
                A Marina tower, a JVC apartment and a Mirdif villa each come
                with different access rules, parking and property layouts.
                The local pages explain what to arrange in yours.
              </p>
              <Link href="/cleaning-services-dubai/areas/" className="text-link">
                See all areas we serve <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="split-media">
              <Image
                src={villaImage.src}
                alt={villaImage.alt}
                width={900}
                height={680}
                sizes="(max-width: 900px) 100vw, 48vw"
              />
            </div>
          </div>
          <ul className="area-grid">
            {areas.map((area) => {
              const areaImage = getImage(area.image);
              return (
                <li key={area.id}>
                  <Link href={area.path} className="area-tile">
                    <Image
                      src={areaImage.src}
                      alt=""
                      width={480}
                      height={360}
                      sizes="(max-width: 640px) 50vw, (max-width: 1080px) 33vw, 20vw"
                    />
                    <span className="area-tile-label">
                      {area.label}
                      <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section className="section">
        <div className="container">
          <div className="pricing-panel">
            <div className="pricing-intro">
              <p className="eyebrow">Pricing</p>
              <h2>Understand the price before you commit</h2>
              <p>
                There is no single price for a clean, because no two homes
                are the same job. Your quote is built from the four factors
                below — and you can ask for it in writing before booking.
              </p>
              {pricesPage && (
                <Link
                  href={pricesPage.path}
                  className="button button-primary button-large"
                >
                  How Pricing Works
                </Link>
              )}
            </div>
            <ul className="pricing-factors">
              {pricingFactors.map((factor) => (
                <li key={factor.title}>
                  <h3>{factor.title}</h3>
                  <p>{factor.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Guides ---------- */}
      {guides.length > 0 && (
        <section className="section section-tinted">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Guides</p>
              <h2>Answers before you book</h2>
              <p>
                Checklists, deposit questions and the small print of hiring
                a cleaning company in Dubai — written plainly.
              </p>
            </div>
            <div className="card-grid">
              {guides.map((guide) => (
                <PageCard key={guide.id} page={guide} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- FAQ ---------- */}
      <section className="section">
        <div className="container narrow">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>Common questions</h2>
          </div>
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
