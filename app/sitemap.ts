import type { MetadataRoute } from "next";
import { TESTIMONIALS_ARE_GENUINE } from "@/lib/content";
import { SERVICE_PAGES } from "@/lib/services";
import { BASE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/commercial", "/about", "/quote", "/privacy", ...(TESTIMONIALS_ARE_GENUINE ? ["/testimonials"] : []), ...Object.keys(SERVICE_PAGES).map((s) => `/services/${s}`)];
  return pages.map((p) => ({ url: `${BASE_URL}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p.startsWith("/services") ? 0.8 : 0.5 }));
}
