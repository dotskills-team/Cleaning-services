interface HeroBookingBarProps {
  /** Live, bookable services from getBookableServices() (gated excluded). */
  services: { id: string; label: string }[];
  /** Live area pages from getAreas(). */
  areas: { id: string; label: string }[];
  bookingHref: string;
}

/**
 * White booking bar under the hero copy. A plain GET form, so it works
 * with or without JavaScript: the chosen service and area arrive on the
 * booking page as query parameters and pre-fill the enquiry form.
 */
export function HeroBookingBar({
  services,
  areas,
  bookingHref,
}: HeroBookingBarProps) {
  return (
    <form className="hero-booking" action={bookingHref} method="get">
      <div className="hero-booking-field">
        <label htmlFor="hero-service">Service</label>
        <select id="hero-service" name="service" defaultValue="">
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.id} value={service.label}>
              {service.label}
            </option>
          ))}
        </select>
      </div>
      <div className="hero-booking-field">
        <label htmlFor="hero-area">Your area</label>
        <select id="hero-area" name="area" defaultValue="">
          <option value="">Select your area</option>
          {areas.map((area) => (
            <option key={area.id} value={area.label}>
              {area.label}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="button button-sky button-large">
        Get My Quote
      </button>
    </form>
  );
}
