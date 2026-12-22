import type { MetadataRoute } from "next";
import { BASE_URL, INDEXABLE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return INDEXABLE
    ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${BASE_URL}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/api/" } }; // pages themselves carry noindex until launch
}
