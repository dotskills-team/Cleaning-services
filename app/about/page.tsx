import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/sections/ContentPage";
import { JsonLd } from "@/components/ui/JsonLd";
import { getSupportPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { pageSchema } from "@/lib/structured-data";

const page = getSupportPage("ABOUT");

export const metadata: Metadata = page ? pageMetadata(page) : {};

export default function AboutPage() {
  if (!page) notFound();
  return (
    <>
      {pageSchema(page).map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
      <ContentPage page={page} />
    </>
  );
}
