import { siteOrigin } from "./site-origin.js";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/workspace/" }],
    sitemap: `${siteOrigin}/sitemap.xml`
  };
}
