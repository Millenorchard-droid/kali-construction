// The live domain. Set NEXT_PUBLIC_SITE_URL in Vercel (for example https://www.kaliconstruction.co.uk)
// only when the site is on that domain. Until then every page tells Google not to index it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
export const INDEXABLE = Boolean(SITE_URL);
export const BASE_URL = SITE_URL || "https://kali-construction.vercel.app";
export const AREA = "London and surrounding areas";
