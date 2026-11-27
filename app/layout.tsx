import type { Metadata } from "next";
import "@fontsource-variable/figtree";
import "./globals.css";
import "./concepts/shared.css";
import "./concepts/concept-1.css";
import "./concepts/concept-2.css";
import "./concepts/concept-3.css";
import SiteFrame from "@/components/SiteFrame";

export const metadata: Metadata = {
  title: "Kali Construction | Property repairs, maintenance and construction",
  description: "Property repairs, maintenance and construction for homes and businesses across London and surrounding areas.",
  robots: { index: false, follow: false }, // preview only: remove at launch
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
