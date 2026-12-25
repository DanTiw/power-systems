import { notFound } from "next/navigation";
import { getPublicPage, getPublicPaths } from "../../../public-site.mjs";
import { metadataForPage } from "../public-metadata.js";
import { serializeStructuredData } from "../structured-data.js";

export const dynamicParams = false;

export function generateStaticParams() {
  // "/products/" has its own route because it reads the search query.
  return getPublicPaths()
    .filter((path) => path !== "/" && path !== "/products/")
    .map((path) => ({ slug: path.split("/").filter(Boolean) }));
}

async function resolvePage(params) {
  const { slug } = await params;
  return getPublicPage(`/${slug.join("/")}/`);
}

export async function generateMetadata({ params }) {
  const page = await resolvePage(params);
  if (page.type !== "page") return { title: "Page not found | Power Metal Works", robots: { index: false, follow: false } };
  return metadataForPage(page);
}

export default async function PublicPage({ params }) {
  const page = await resolvePage(params);
  if (page.type !== "page") notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(page) }} />
      <div dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />
    </>
  );
}
