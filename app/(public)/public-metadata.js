import { siteOrigin } from "../site-origin.js";
import { ogImageFor } from "../../site-images.mjs";

export function metadataForPage(page, { noindex = false } = {}) {
  const hidden = noindex || page.path.startsWith("/category/");
  const image = { url: ogImageFor(page.path), width: 1200, height: 630, alt: page.title };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.canonical },
    robots: { index: !hidden, follow: true, googleBot: { index: !hidden, follow: true, "max-image-preview": "large" } },
    openGraph: {
      type: page.openGraphType,
      siteName: "Power Metal Works",
      title: page.title,
      description: page.description,
      url: page.canonical,
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image]
    }
  };
}

export function absoluteSiteUrl(path) {
  return new URL(path, siteOrigin).toString();
}
