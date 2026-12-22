import type { Metadata } from "next";
import "@fontsource-variable/figtree";
import "@fontsource-variable/montserrat";
import "./globals.css";
import "./concepts/shared.css";
import "./concepts/concept-1.css";
import "./concepts/concept-2.css";
import "./concepts/concept-3.css";
import SiteFrame from "@/components/SiteFrame";
import JsonLd from "@/components/JsonLd";
import { CONTACT, SERVICES, serviceSlug } from "@/lib/content";
import { BASE_URL, INDEXABLE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Property Maintenance & Builders in London | Kali Construction",
  description: "Property repairs, maintenance and construction for homes and businesses across London and surrounding areas. Request a free quote.",
  openGraph: { type: "website", locale: "en_GB", siteName: "Kali Construction", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  // Indexed only once NEXT_PUBLIC_SITE_URL is set to the live domain.
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
};

const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${BASE_URL}/#business`,
  name: "Kali Construction",
  url: BASE_URL,
  telephone: CONTACT.phoneHref.replace("tel:", ""),
  email: CONTACT.email,
  image: `${BASE_URL}/og.png`,
  description: "Property repairs, maintenance and construction for homes and businesses across London and surrounding areas.",
  areaServed: ["London", "Greater London"],
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${BASE_URL}/services/${serviceSlug(s.title)}` } })) },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <JsonLd data={BUSINESS} />
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
