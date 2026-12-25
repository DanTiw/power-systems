import { images, ogImages } from "./site-image-manifest.mjs";

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

export function imageInfo(src) {
  if (!Object.hasOwn(images, src)) throw new Error(`Unknown image: ${src}`);
  const { width, height, variants } = images[src];
  const srcset = [
    ...variants.map((size) => `${src.replace(/\.webp$/, `-${size}.webp`)} ${size}w`),
    `${src} ${width}w`
  ].join(", ");
  return { src, width, height, srcset };
}

export function imgTag(src, { alt = "", sizes = "100vw", priority = false, lazy = true, className = "", attrs = "" } = {}) {
  const info = imageInfo(src);
  const parts = [
    `src="${info.src}"`,
    `srcset="${info.srcset}"`,
    `sizes="${escapeHtml(sizes)}"`,
    `width="${info.width}"`,
    `height="${info.height}"`,
    `alt="${escapeHtml(alt)}"`,
    `decoding="async"`
  ];
  if (priority) parts.push(`loading="eager"`, `fetchpriority="high"`);
  else if (lazy) parts.push(`loading="lazy"`);
  if (className) parts.push(`class="${escapeHtml(className)}"`);
  if (attrs) parts.push(attrs);
  return `<img ${parts.join(" ")}>`;
}

export function ogImageFor(path) {
  return Object.hasOwn(ogImages, path) ? ogImages[path] : "/og/default.jpg";
}
