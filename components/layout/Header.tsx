import Image from "next/image";
import Link from "next/link";
import { getBookingHref, getMainNav, getSite } from "@/lib/content";
import { NavLinks } from "./NavLinks";

/**
 * Site header. Server component: nav data comes from the repository here
 * and is passed as plain props to the client NavLinks, so the content
 * catalogue never ships in the client bundle.
 *
 * Logo intrinsic size is the real file ratio (1080×503) scaled down, so
 * the browser reserves the right box and nothing shifts while it loads.
 */
export function Header() {
  const site = getSite();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${site.name} home`}>
          <Image
            src="/images/logo.png"
            alt={`${site.name} logo`}
            width={324}
            height={151}
            priority
          />
        </Link>
        <NavLinks items={getMainNav()} bookingHref={getBookingHref()} />
      </div>
    </header>
  );
}
