import TestimonialsClient from "@/components/TestimonialsClient";
import FinalCta from "@/components/FinalCta";
import { TESTIMONIALS_ARE_GENUINE } from "@/lib/content";

export const metadata = { title: "Testimonials | Kali Construction", description: "What customers say about Kali Construction.", alternates: { canonical: "/testimonials" }, ...(TESTIMONIALS_ARE_GENUINE ? {} : { robots: { index: false, follow: true } }) };

export default function Testimonials() {
  return (
    <>
      <TestimonialsClient />
      <div style={{ height: 80 }} />
      <FinalCta headline="Add yours to the list." text="See what we can do for your property." button="Get a Quote →" href="/quote" />
    </>
  );
}
