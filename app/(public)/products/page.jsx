import { getPublicPage } from "../../../public-site.mjs";
import { metadataForPage } from "../public-metadata.js";
import { serializeStructuredData } from "../structured-data.js";

async function resolvePage(searchParams) {
  const params = await searchParams;
  const q = String([params.q].flat()[0] ?? "").trim();
  return { page: getPublicPage("/products/", { q }), query: q };
}

export async function generateMetadata({ searchParams }) {
  const { page, query } = await resolvePage(searchParams);
  return metadataForPage(page, { noindex: Boolean(query) });
}

export default async function ProductsPage({ searchParams }) {
  const { page, query } = await resolvePage(searchParams);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(page, { query }) }} />
      <div dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />
    </>
  );
}
