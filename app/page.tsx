import Link from "@/components/SiteLink";
import Picker from "@/components/Picker";
import HowItWorks from "@/components/HowItWorks";
import TestimonialCard from "@/components/TestimonialCard";
import Faq from "@/components/Faq";
import { CONTACT, HOME_TESTIMONIAL_INDEXES, TESTIMONIALS, TESTIMONIALS_ARE_GENUINE, SAMPLE_REVIEW_NOTE } from "@/lib/content";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow hero-eyebrow">ALL TRADES • LONDON &amp; SURROUNDING AREAS</p>
          <h1>We get to the <span className="hero-mark">bottom of it.</span></h1>
          <p className="lead">Fix what isn’t working. From everyday repairs to larger renovations<br />and building work, we’ll manage the job from start to finish.</p>
          <div className="hero-actions on-dark">
            <Link href="/quote" className="btn-filled">Request a Quote →</Link>
            <Link href="/services" className="btn-outline">What We Offer</Link>
          </div>
          <Picker />
        </div>
      </section>

      {/* How it works (Point 6: approved card layout, same wording as Services) */}
      <section className="hiw-section hiw-light">
        <div className="section">
          <p className="eyebrow" style={{ marginBottom: 12 }}>How it works</p>
          <h2 className="hd tight" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", marginBottom: 28 }}>Simple from start to finish.</h2>
          <HowItWorks />
        </div>
      </section>

      {/* Testimonials (same cards as the Testimonials page, links through to it) */}
      <section className="section home-testimonials">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: 12 }}>TESTIMONIALS</p>
            <h2 className="hd tight" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>What our customers say.</h2>
          </div>
        </div>
        <div className="t-grid t-grid-4">
          {HOME_TESTIMONIAL_INDEXES.map((i) => (
            <TestimonialCard key={i} t={TESTIMONIALS[i]} />
          ))}
        </div>
        {!TESTIMONIALS_ARE_GENUINE && <p className="sample-note">{SAMPLE_REVIEW_NOTE}</p>}
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Link href="/testimonials" className="btn-ghost">Read all testimonials →</Link>
        </div>
      </section>

      {/* Get started */}
      <section id="get-started" className="wrap get-started" style={{ paddingBottom: 80, scrollMarginTop: 100 }}>
        <div className="dark get-started-box" style={{ padding: 40 }}>
          <h2 className="hd tight" style={{ color: "var(--on-dark)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", textTransform: "uppercase", marginBottom: 32 }}>Get started</h2>
          <div className="grid-3">
            <div className="contact-card">
              <p className="eyebrow" style={{ color: "var(--on-dark-muted)", marginBottom: 12 }}>CALL US</p>
              <p style={{ fontWeight: 600, fontSize: 16, lineHeight: 1.35, marginBottom: 20 }}>Let&rsquo;s talk about your job.</p>
              <a href={CONTACT.phoneHref} className="btn-outline" style={{ fontSize: 13, padding: "10px 16px" }}>Call {CONTACT.phoneDisplay}</a>
            </div>
            <div className="contact-card">
              <p className="eyebrow" style={{ color: "var(--lime)", marginBottom: 12 }}>WHATSAPP</p>
              <p style={{ fontWeight: 600, fontSize: 16, lineHeight: 1.35, marginBottom: 20 }}>Send us pictures of the issue for a fast response.</p>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-filled" style={{ fontSize: 13, padding: "10px 16px", borderColor: "var(--lime)" }}>Message on WhatsApp →</a>
            </div>
            <div className="contact-card">
              <p className="eyebrow" style={{ color: "var(--on-dark-muted)", marginBottom: 12 }}>EMAIL US</p>
              <p style={{ fontWeight: 600, fontSize: 16, lineHeight: 1.35, marginBottom: 20 }}>Drop us an email with the details.</p>
              <a href={`mailto:${CONTACT.email}`} className="btn-outline" style={{ fontSize: 13, padding: "10px 16px" }}>Email our team</a>
            </div>
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
