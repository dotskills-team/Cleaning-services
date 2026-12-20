import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { getSite } from "@/lib/content";
import { localBusinessSchema, websiteSchema } from "@/lib/structured-data";
import "./globals.css";

/**
 * Manrope is self-hosted (app/fonts, SIL OFL — see OFL.txt) so builds and
 * page loads never depend on Google Fonts being reachable. Variable
 * weight 400–800, latin + latin-ext subsets.
 */
const manrope = localFont({
  src: [
    { path: "./fonts/manrope-latin.woff2", style: "normal" },
    { path: "./fonts/manrope-latin-ext.woff2", style: "normal" },
  ],
  weight: "400 800",
  variable: "--font-manrope",
  display: "swap",
});

const site = getSite();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: "%s",
  },
  description: site.description,
  robots: { index: true, follow: true },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_AE",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AE" className={manrope.variable}>
      <body>
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={websiteSchema()} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
