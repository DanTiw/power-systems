import { siteOrigin } from "../site-origin.js";

export function metadataForPage(page) {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.canonical },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    openGraph: {
      type: page.openGraphType,
      siteName: "Vanguard Power Systems",
      title: page.title,
      description: page.description,
      url: page.canonical
    }
  };
}

export function absoluteSiteUrl(path) {
  return new URL(path, siteOrigin).toString();
}
