import { getPublicPage } from "../../public-site.mjs";
import { metadataForPage } from "./public-metadata.js";
import { serializeStructuredData } from "./structured-data.js";

const page = getPublicPage("/");

export const metadata = metadataForPage(page);

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(page) }} />
      <div dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />
    </>
  );
}
