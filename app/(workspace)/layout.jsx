import "../../styles.css";

export const metadata = {
  title: "Operations demo workspace | Vanguard Power Systems Ops",
  description: "Private-path demo workspace with browser-only sample warehouse records. No live warehouse services are connected.",
  robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false, noarchive: true } },
  icons: { icon: "/favicon.svg" }
};

export const viewport = { themeColor: "#142832" };

export default function WorkspaceLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
