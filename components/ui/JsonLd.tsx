import { serializeJsonLd, type JsonLdData } from "@/lib/structured-data";

/** Renders one JSON-LD block, escaped so copy can never break out of it. */
export function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
