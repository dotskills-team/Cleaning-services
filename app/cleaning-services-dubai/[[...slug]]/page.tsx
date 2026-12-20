import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/sections/ContentPage";
import { JsonLd } from "@/components/ui/JsonLd";
import { getAllPages, getPageByPath } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { pageSchema } from "@/lib/structured-data";

const PREFIX = "/cleaning-services-dubai/";

interface RouteProps {
  params: Promise<{ slug?: string[] }>;
}

/**
 * Every live topical page (pillar, Tier 1/2/3, guides index) generated
 * from content data. Gated services are excluded by the repository, and
 * dynamicParams=false means their URLs 404 until confirmed.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPages()
    .filter((page) => page.path.startsWith(PREFIX))
    .map((page) => ({
      slug: page.path
        .slice(PREFIX.length)
        .split("/")
        .filter(Boolean),
    }));
}

async function resolvePage(params: RouteProps["params"]) {
  const { slug = [] } = await params;
  const path = slug.length ? `${PREFIX}${slug.join("/")}/` : PREFIX;
  return getPageByPath(path);
}

export async function generateMetadata({
  params,
}: RouteProps): Promise<Metadata> {
  const page = await resolvePage(params);
  return page ? pageMetadata(page) : {};
}

export default async function TopicalPage({ params }: RouteProps) {
  const page = await resolvePage(params);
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
