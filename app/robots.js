import { siteOrigin } from "./site-origin.js";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteOrigin}/sitemap.xml`
  };
}
