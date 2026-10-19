import { notFound } from "next/navigation";
import { getPublicPage, getPublicPaths } from "../../../public-site.mjs";
import { metadataForPage } from "../public-metadata.js";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublicPaths()
    .filter((path) => path !== "/")
    .map((path) => ({ slug: path.split("/").filter(Boolean) }));
}

async function resolvePage(params, searchParams) {
  const { slug } = await params;
  const query = searchParams ? await searchParams : {};
  const pathname = `/${slug.join("/")}/`;
  return getPublicPage(pathname, query);
}

export async function generateMetadata({ params, searchParams }) {
  const page = await resolvePage(params, searchParams);
  if (page.type !== "page") return { title: "Page not found | Vanguard Power Systems", robots: { index: false, follow: false } };
  return metadataForPage(page);
}

export default async function PublicPage({ params, searchParams }) {
  const page = await resolvePage(params, searchParams);
  if (page.type !== "page") notFound();
  return <div dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />;
}
