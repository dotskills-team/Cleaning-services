"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/types";

/**
 * Desktop nav + mobile menu. Plain links, no hover effects that shift
 * layout. The active item is the longest nav href that prefixes the
 * current path, so child pages light up their parent section (and the
 * pillar "Services" item does not win over a more specific section).
 */
export function NavLinks({
  items,
  bookingHref,
}: {
  items: NavItem[];
  bookingHref: string;
}) {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const activeHref = items
    .map((item) => item.href)
    .filter((href) => href !== "/" && pathname.startsWith(href))
    .sort((a, b) => b.length - a.length)[0];

  // Close on navigation and on Escape (returning focus to the toggle).
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <nav className="main-nav" aria-label="Main navigation">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={item.href === activeHref ? "nav-link is-active" : "nav-link"}
            aria-current={item.href === activeHref ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <Link href={bookingHref} className="button button-primary button-small">
          Book a Clean
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={item.href === activeHref ? "is-active" : undefined}
              aria-current={item.href === activeHref ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={bookingHref}
            className="button button-primary"
            onClick={() => setMenuOpen(false)}
          >
            Book a Clean
          </Link>
        </nav>
      )}
    </>
  );
}
