import { CONCEPTS } from "@/lib/concepts";

// Only /concept-1, /concept-2 and /concept-3 exist. Anything else is a 404.
export const metadata = { robots: { index: false, follow: false } };
export const dynamicParams = false;
export const generateStaticParams = () => CONCEPTS.map((c) => ({ concept: c.slug }));

export default function ConceptLayout({ children }: { children: React.ReactNode }) {
  return children;
}
