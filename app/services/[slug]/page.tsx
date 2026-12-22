import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FinalCta from "@/components/FinalCta";
import IconTile from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import StepCards from "@/components/StepCards";
import { SERVICES, serviceSlug } from "@/lib/content";
import { SERVICE_PAGES } from "@/lib/services";
import { BASE_URL } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(SERVICE_PAGES).map((slug) => ({ slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = SERVICE_PAGES[params.slug];
  if (!p) return {};
  return {
    title: `${p.title} | Kali Construction`,
    description: p.description,
    alternates: { canonical: `/services/${params.slug}` },
    openGraph: { title: p.title, description: p.description, url: `/services/${params.slug}`, images: ["/og.png"] },
  };
}

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const page = SERVICE_PAGES[params.slug];
  const service = SERVICES.find((s) => serviceSlug(s.title) === params.slug);
  if (!page || !service) notFound();
  const quote = `/quote?service=${params.slug}`;

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", name: page.h1, serviceType: service.title, description: page.description, areaServed: "London", provider: { "@id": `${BASE_URL}/#business` }, url: `${BASE_URL}/services/${params.slug}` },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
            { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
            { "@type": "ListItem", position: 3, name: service.title, item: `${BASE_URL}/services/${params.slug}` },
          ] },
          { "@type": "FAQPage", mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ],
      }} />

      <section className="section" style={{ paddingBottom: 40 }}>
        <p className="eyebrow" style={{ marginBottom: 14 }}><Link href="/services">SERVICES</Link> / {service.title.toUpperCase()}</p>
        <h1 className="hd tight" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", marginBottom: 20, maxWidth: 820 }}>{page.h1}.</h1>
        <p className="svc-intro">{page.intro}</p>
        <Link href={quote} className="btn-filled" style={{ marginTop: 24 }}>Request a Quote →</Link>
      </section>

      <section className="wrap svc-cols">
        <div className="card-white svc-card">
          <IconTile name={service.icon} />
          <h2 className="hd tight">What we can help with.</h2>
          <ul>{page.includes.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="card-white svc-card">
          <IconTile name="pound" />
          <h2 className="hd tight">What affects the cost.</h2>
          <ul>{page.cost.map((x) => <li key={x}>{x}</li>)}</ul>
          <p>We confirm the work and the cost before anything gets started.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <h2 className="hd tight svc-h2">Common questions.</h2>
        {page.faqs.map((f) => (
          <div key={f.q} className="svc-faq"><h3>{f.q}</h3><p>{f.a}</p></div>
        ))}
      </section>

      <section className="hiw-section hiw-light">
        <div className="section">
          <p className="eyebrow" style={{ marginBottom: 12 }}>HOW IT WORKS</p>
          <h2 className="hd tight svc-h2">Simple from start to finish.</h2>
          <StepCards />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <h2 className="hd tight svc-h2">Related services.</h2>
        <ul className="svc-links">
          {page.related.map((slug) => <li key={slug}><Link href={`/services/${slug}`}>{SERVICES.find((s) => serviceSlug(s.title) === slug)?.title} →</Link></li>)}
        </ul>
      </section>

      <FinalCta headline="Ready when you are." text="Tell us what you need and we’ll take it from there." button="Request a Quote →" href={quote} />
    </>
  );
}
