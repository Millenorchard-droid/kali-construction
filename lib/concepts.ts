// The three design previews. The original site (no prefix) is not affected by any of them.
export const CONCEPTS = [
  {
    id: "1", slug: "concept-1", name: "Graphite Lime", note: "Premium, contemporary, confident. Rounded, floating navigation, strong dark and light contrast.",
    swatches: ["#252824", "#343832", "#F3F1E9", "#FAFAF6", "#E7FF87", "#C7E65B", "#64685F", "#DCDDD2"],
  },
  {
    id: "2", slug: "concept-2", name: "Industrial Luxury", note: "Bold, industrial, exclusive. Square edges, photographic hero, oversized uppercase headings.",
    swatches: ["#191D1A", "#30352F", "#EAE8DF", "#F7F7F2", "#C9F36B", "#A9D94D", "#62675F", "#D5D3C9"],
  },
  {
    id: "3", slug: "concept-3", name: "Architectural Stone", note: "Minimalist and refined. Light split hero, hairlines, generous space, lime used sparingly.",
    swatches: ["#F5F3EB", "#E8E5DA", "#20231F", "#FFFFFF", "#D9F77A", "#BFE65A", "#62645B", "#D4D1C5"],
  },
] as const;

/** "/concept-2/services" -> "/concept-2". Returns "" on the original site. */
export const conceptBase = (pathname: string | null) => pathname?.match(/^\/concept-[123](?=\/|$)/)?.[0] ?? "";
