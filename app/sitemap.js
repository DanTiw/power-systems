import { getPublicPaths } from "../public-site.mjs";
import { siteOrigin } from "./site-origin.js";

export default function sitemap() {
  return getPublicPaths().map((path) => ({
    url: `${siteOrigin}${path}`,
    changeFrequency: path.startsWith("/electrical-panel/") ? "yearly" : "monthly",
    priority: path === "/" ? 1 : path === "/products/" ? 0.9 : 0.7
  }));
}
