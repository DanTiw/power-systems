import { siteOrigin } from "../site-origin.js";
import { articles, certificateData, faqItems, productData } from "../../public-site.mjs";
import { company, contentUpdated, productContent, articleContent } from "../../site-content.mjs";
import { ogImageFor } from "../../site-images.mjs";

const SOLAR_PANEL_PATH = "/products/solar-power-panel/";
const absolute = (path) => new URL(path, siteOrigin).toString();
const organizationId = `${absolute("/")}#organization`;
const websiteId = `${absolute("/")}#website`;
const organizationRef = { "@id": organizationId };

const entities = { amp: "&", lt: "<", gt: ">", quot: "\"", "#39": "'" };
const textOf = (html) => html
  .replace(/<br\s*\/?>/gi, " ")
  .replace(/<[^>]*>/g, "")
  .replace(/&(amp|lt|gt|quot|#39);/g, (_, name) => entities[name])
  .replace(/\s+/g, " ")
  .trim();

function certification(cert) {
  return {
    "@type": "Certification",
    name: cert.title,
    certificationIdentification: cert.certNumber,
    issuedBy: { "@type": "Organization", name: cert.authority }
  };
}

function organization(page) {
  const node = {
    "@type": "Organization",
    "@id": organizationId,
    name: company.name,
    url: absolute("/"),
    logo: absolute("/IMG/LOGO.webp"),
    description: company.description,
    email: company.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${company.whatsapp}`,
      email: company.email
    }
  };
  // Only claim the ISO certificate on pages that actually show it.
  if (page.bodyHtml.includes("id=\"certifications-quality\"")) {
    node.hasCertification = certificateData.filter((cert) => cert.badgeType === "iso").map(certification);
  }
  return node;
}

function breadcrumbs(path, name) {
  const trail = [["/", "Home"]];
  if (path.startsWith("/products/") && path !== "/products/") trail.push(["/products/", "Products"]);
  if (path.startsWith("/electrical-panel/") || path.startsWith("/category/")) trail.push(["/electrical-panels-blog/", "Insights"]);
  trail.push([path, name]);
  return {
    "@type": "BreadcrumbList",
    "@id": `${absolute(path)}#breadcrumb`,
    itemListElement: trail.map(([itemPath, itemName], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: itemName,
      item: absolute(itemPath)
    }))
  };
}

function faqPage(path, items) {
  return {
    "@type": "FAQPage",
    "@id": `${absolute(path)}#faq`,
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer }
    }))
  };
}

function productNode(product) {
  const url = absolute(product.path);
  const node = {
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.title,
    url,
    description: productContent[product.path]?.answer || product.summary,
    image: (product.images?.length ? product.images : [ogImageFor(product.path)]).map(absolute),
    category: product.family,
    brand: organizationRef,
    manufacturer: organizationRef,
    additionalProperty: product.specs.map(([name, value]) => ({ "@type": "PropertyValue", name, value }))
  };
  if (product.path === SOLAR_PANEL_PATH) {
    node.hasCertification = certificateData.filter((cert) => cert.badgeType === "erda").map(certification);
  }
  return node;
}

function articleNode(article) {
  const url = absolute(article.path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title,
    description: articleContent[article.path]?.answer || article.description,
    image: absolute(article.image || ogImageFor(article.path)),
    dateModified: contentUpdated,
    mainEntityOfPage: url,
    publisher: organizationRef,
    author: organizationRef,
    isPartOf: { "@id": websiteId }
  };
}

// Lists products in the order the catalogue page shows them.
function productList(page) {
  const shown = [...page.bodyHtml.matchAll(/<h3><a href="(\/products\/[^"]+\/)"/g)].map((match) => match[1]);
  const byPath = new Map(productData.map((product) => [product.path, product]));
  return {
    "@type": "ItemList",
    "@id": `${absolute("/products/")}#products`,
    itemListElement: [...new Set(shown)].filter((path) => byPath.has(path)).map((path, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: byPath.get(path).shortTitle,
      url: absolute(path)
    }))
  };
}

export function structuredDataFor(page, { query = "" } = {}) {
  const { path } = page;
  const graph = [
    organization(page),
    { "@type": "WebSite", "@id": websiteId, name: company.name, url: absolute("/"), publisher: organizationRef }
  ];
  const product = productData.find((item) => item.path === path);
  const article = articles.find((item) => item.path === path);
  const heading = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(page.bodyHtml);

  if (path !== "/") {
    graph.push(breadcrumbs(path, product?.title || article?.title || (heading ? textOf(heading[1]) : page.title)));
  }
  if (product) {
    graph.push(productNode(product));
    const faqs = productContent[path]?.faqs;
    if (faqs?.length) graph.push(faqPage(path, faqs.map(({ q, a }) => [q, a])));
  }
  if (article) graph.push(articleNode(article));
  if (path === "/faqs/") graph.push(faqPage(path, faqItems));
  if (path === "/products/" && !query) graph.push(productList(page));

  const pageType = path.startsWith("/contact-us") ? "ContactPage" : path.startsWith("/about") ? "AboutPage" : null;
  if (pageType) {
    graph.push({
      "@type": pageType,
      "@id": `${absolute(path)}#webpage`,
      url: absolute(path),
      name: page.title,
      description: page.description,
      isPartOf: { "@id": websiteId },
      about: organizationRef
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function serializeStructuredData(page, options) {
  return JSON.stringify(structuredDataFor(page, options)).replace(/</g, "\\u003c");
}
