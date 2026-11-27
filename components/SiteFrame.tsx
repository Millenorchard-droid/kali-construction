"use client";

import { usePathname } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { conceptBase } from "@/lib/concepts";

// Wraps every page. On /concept-N it tags the wrapper so that concept's stylesheet applies.
export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/design-preview")) return <>{children}</>;
  const concept = conceptBase(pathname).slice(-1);
  return (
    <div className={concept ? "concept" : undefined} data-concept={concept || undefined}>
      <Nav />
      <main className="page-enter">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
