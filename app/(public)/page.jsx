import { getPublicPage } from "../../public-site.mjs";

const page = getPublicPage("/");

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: page.canonical },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: { type: "website", siteName: "Vanguard Power Systems", title: page.title, description: page.description, url: page.canonical }
};

export default function HomePage() {
  return <div dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />;
}
