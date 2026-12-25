import { Space_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { siteOrigin } from "../site-origin.js";
import "../../public-site.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap"
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata = {
  metadataBase: new URL(siteOrigin),
  applicationName: "Power Metal Works",
  title: { default: "Power Metal Works | Industrial Electrical Systems" },
  description: "Industrial switchgear, power distribution, and control systems.",
  openGraph: { type: "website", siteName: "Power Metal Works", title: "Power Metal Works", description: "Industrial switchgear, power distribution, and control systems." },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" }
    ],
    apple: "/apple-touch-icon.png"
  }
};

export const viewport = { themeColor: "#0b1d22" };

export default function PublicLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="public-site" suppressHydrationWarning>
        {children}
        <Script src="/site-interactions.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
