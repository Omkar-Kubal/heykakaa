import type { Metadata } from "next";
import "./site.css";
import { FirebasePageViews } from "./components/firebase-page-views";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { SiteMotion } from "./components/site-motion";
import { AnalyticsConsentNotice } from "./components/analytics-consent-notice";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.heykakaa.com"),
  title: "HeyKakaa | Android apps by Kaka",
  description:
    "Android apps by Kaka, an independent developer, and the full build series behind one of them.",
  applicationName: "HeyKakaa",
  creator: "@hey.kakaa",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="site">
        <SiteMotion />
        <SiteHeader />
        {children}
        <SiteFooter />
        <FirebasePageViews />
        <AnalyticsConsentNotice />
      </body>
    </html>
  );
}
