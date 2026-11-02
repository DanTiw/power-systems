import Script from "next/script";
import { siteOrigin } from "../site-origin.js";
import "../../public-site.css";

export const metadata = {
  metadataBase: new URL(siteOrigin),
  applicationName: "Power Metal Works",
  title: { default: "Power Metal Works | Industrial Electrical Systems" },
  description: "Industrial switchgear, power distribution, and control systems.",
  openGraph: { type: "website", siteName: "Power Metal Works", title: "Power Metal Works", description: "Industrial switchgear, power distribution, and control systems." },
  icons: { icon: "/favicon.svg" }
};

export const viewport = { themeColor: "#0b1d22" };

export default function PublicLayout({ children }) {
  return (
    <html lang="en">
      <body className="public-site">
        {children}
        <Script src="/site-interactions.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
