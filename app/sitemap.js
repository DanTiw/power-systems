import { articles, getPublicPaths, productData } from "../public-site.mjs";
import { contentUpdated } from "../site-content.mjs";
import { siteOrigin } from "./site-origin.js";

const imagesByPath = new Map([
  ...productData.map((product) => [product.path, product.images || []]),
  ...articles.map((article) => [article.path, article.image ? [article.image] : []])
]);

export default function sitemap() {
  // Category pages are noindex, so they stay out of the sitemap.
  return getPublicPaths().filter((path) => !path.startsWith("/category/")).map((path) => {
    const images = imagesByPath.get(path);
    return {
      url: `${siteOrigin}${path}`,
      lastModified: contentUpdated,
      changeFrequency: path.startsWith("/electrical-panel/") ? "yearly" : "monthly",
      priority: path === "/" ? 1 : path === "/products/" ? 0.9 : 0.7,
      ...(images?.length ? { images: images.map((image) => new URL(image, siteOrigin).toString()) } : {})
    };
  });
}
