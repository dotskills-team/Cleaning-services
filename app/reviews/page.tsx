import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/sections/ContentPage";
import { JsonLd } from "@/components/ui/JsonLd";
import { getBookingHref, getReviews, getSupportPage } from "@/lib/content";
import { formatUpdatedAt, pageMetadata } from "@/lib/seo";
import { pageSchema } from "@/lib/structured-data";

/**
 * Reviews: genuine, verified reviews only (content/site.ts `reviews`).
 * While none exist the page shows an honest empty state, is noindex, and
 * is excluded from the sitemap — no invented testimonials or ratings.
 * Adding the first real review flips all of that automatically.
 */
const page = getSupportPage("REVIEWS");
const reviews = getReviews();

export const metadata: Metadata = page
  ? pageMetadata(page, { noindex: reviews.length === 0 })
  : {};

export default function ReviewsPage() {
  if (!page) notFound();
  return (
    <>
      {pageSchema(page).map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
      <ContentPage page={page} />
      <section className="section">
        <div className="container narrow">
          {reviews.length === 0 ? (
            <div className="empty-state">
              <h2>Reviews, as they are verified</h2>
              <p>
                We only publish reviews from completed, verified bookings —
                with the service and community attached — so this page
                stays empty until the first ones are collected. In the
                meantime, ask what evidence we can show you when you request a
                quote, and judge us on the answers you get when you ask for
                a written scope before any work begins.
              </p>
              <Link
                href={getBookingHref()}
                className="button button-primary"
              >
                Request a Written Quote
              </Link>
            </div>
          ) : (
            <div className="review-list">
              {reviews.map((review, index) => (
                <figure
                  key={`${review.author}-${review.date}-${index}`}
                  className="review-card"
                >
                  {review.rating ? (
                    <p
                      className="review-rating"
                      aria-label={`Rated ${review.rating} out of 5`}
                    >
                      <span aria-hidden="true">
                        {"★".repeat(review.rating)}
                        {"☆".repeat(5 - review.rating)}
                      </span>
                    </p>
                  ) : null}
                  <blockquote>
                    <p>{review.text}</p>
                  </blockquote>
                  <figcaption>
                    {review.author}
                    {review.area ? ` · ${review.area}` : ""}
                    {review.service ? ` · ${review.service}` : ""}
                    {` · ${formatUpdatedAt(review.date)}`}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
