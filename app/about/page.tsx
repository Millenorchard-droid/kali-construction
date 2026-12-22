import IconTile, { IconName } from "@/components/Icon";
import FinalCta from "@/components/FinalCta";
import Reveal from "@/components/Reveal";
import { COMPANY, SHOW_PLACEHOLDER_LABELS } from "@/lib/content";

export const metadata = { title: "About Us | Kali Construction", description: "Who Kali Construction are and how we manage property work for homeowners, landlords and businesses across London.", alternates: { canonical: "/about" } };

// Four sections, in order: 1 Introduction, 2 Trust boxes, 3 Who we work with, 4 Company information.
// Edit copy here. Company details and certifications live in lib/content.ts and are never published unverified.

const INTRO = [
  "Kali Construction provides property repairs, maintenance and construction services for homeowners, landlords and businesses across London and surrounding areas.",
  "From everyday repairs and smaller jobs to kitchens, bathrooms, renovations and extensions, we cover a wide range of property works, bringing together the right trades for each project.",
  "We take care of the process from start to finish, coordinating the work, keeping communication clear and making sure customers know what to expect along the way.",
];

type Item = { icon: IconName; title: string; body: string; tag: string };

const TRUST: Item[] = [
  // Use only if it matches the confirmed insurance arrangements.
  { icon: "shield", title: "Fully Insured", body: "Public liability insurance on every job.", tag: "EVERY JOB" },
  // TODO (Nelly): confirm this wording matches the registration status of the engineers or company doing gas work.
  { icon: "flame", title: "Gas Safe Registered", body: "Registered engineers for gas works.", tag: "GAS WORKS" },
  { icon: "pound", title: "Clear Pricing", body: "Clear quotes, with costs agreed before work begins.", tag: "AGREED FIRST" },
];

const WHO: Item[] = [
  { icon: "home", title: "Homeowners", body: "Repairs, improvements and renovations for your home.", tag: "YOUR HOME" },
  { icon: "key", title: "Landlords & Agents", body: "Property maintenance and refurbishment between tenancies.", tag: "LETTINGS" },
  { icon: "building2", title: "Businesses", body: "Commercial repairs and building works for offices, shops and other business premises.", tag: "COMMERCIAL" },
];

function InfoCard({ icon, title, body, tag }: Item) {
  return (
    <article className="card-white lift about-card">
      <div className="about-card-top">
        <IconTile name={icon} />
        <span className="badge-outline" style={{ fontSize: 10 }}>{tag}</span>
      </div>
      <h3 className="hd tight">{title}</h3>
      <p>{body}</p>
    </article>
  );
}

function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="about-todo">{children}</span>;
}

export default function About() {
  const showPh = SHOW_PLACEHOLDER_LABELS;
  const officeLines = COMPANY.registeredOffice ? COMPANY.registeredOffice.split(/\n|,\s*/) : null;

  // In production (placeholder labels off) a company-information card only appears once its data is confirmed.
  const showOffice = Boolean(officeLines) || showPh;
  const showReg = Boolean(COMPANY.registeredName && COMPANY.registrationNumber) || showPh;
  const companyCards = [showOffice, showReg].filter(Boolean).length;

  return (
    <>
      {/* SECTION 1: introduction, centred */}
      <section className="wrap about-sec" aria-labelledby="about-intro">
        <Reveal>
          <div className="about-intro">
            <p className="eyebrow">ABOUT US</p>
            <h1 id="about-intro" className="hd tight">Who we are.</h1>
            {INTRO.map((t) => <p key={t} className="about-intro-p">{t}</p>)}
          </div>
        </Reveal>
      </section>

      {/* SECTION 2: three trust boxes */}
      <div className="about-band">
      <section className="wrap about-sec about-centred" aria-labelledby="about-trust">
        <Reveal>
          <div className="about-centre-head">
            <p className="eyebrow">HOW WE WORK</p>
            <h2 id="about-trust" className="hd tight about-h2">Why choose Kali Construction?</h2>
          </div>
          <div className="about-grid">
            {TRUST.map((t) => <InfoCard key={t.title} {...t} />)}
          </div>
        </Reveal>
      </section>
      </div>

      {/* SECTION 3: who we work with */}
      <section className="wrap about-sec about-centred" aria-labelledby="about-who">
        <Reveal>
          <div className="about-centre-head">
            <p className="eyebrow">OUR CLIENTS</p>
            <h2 id="about-who" className="hd tight about-h2">Who we work with.</h2>
          </div>
          <div className="about-grid">
            {WHO.map((t) => <InfoCard key={t.title} {...t} />)}
          </div>
        </Reveal>
      </section>

      {/* SECTION 4: company information */}
      {companyCards > 0 && (
        <section className="wrap about-sec" aria-labelledby="about-company">
          <Reveal>
            <div className="about-centre-head">
              <p className="eyebrow">COMPANY INFORMATION</p>
              <h2 id="about-company" className="hd tight about-h2">Company details.</h2>
            </div>
            <div className="about-company">
              {showOffice && (
                <article className="card-white about-card about-card-left">
                  <div className="about-card-head"><IconTile name="pin" /><h3 className="hd tight">Registered Office</h3></div>
                  <hr className="about-rule" />
                  {officeLines ? (
                    <address className="about-addr">{officeLines.map((l) => <span key={l}>{l}</span>)}</address>
                  ) : (
                    <address className="about-addr"><Placeholder>Registered office address to be supplied by Nelly</Placeholder></address>
                  )}
                </article>
              )}
              {showReg && (
                <article className="card-white about-card about-card-left">
                  <div className="about-card-head"><IconTile name="building" /><h3 className="hd tight">Company Registration</h3></div>
                  <hr className="about-rule" />
                  <dl className="about-dl">
                    <dt>Registered name</dt>
                    <dd>{COMPANY.registeredName ?? <Placeholder>Legal company name to be confirmed</Placeholder>}</dd>
                    <dt>Companies House number</dt>
                    <dd>{COMPANY.registrationNumber ?? <Placeholder>Registration number to be confirmed</Placeholder>}</dd>
                  </dl>
                </article>
              )}
            </div>
          </Reveal>
        </section>
      )}

      {/* Closing call to action */}
      <FinalCta
        headline="Have a project in mind?"
        text="Now you know a little more about us, we’d love to hear about your plans. Tell us what you need and we’ll take it from there."
        button="Get a Quote →"
        href="/quote"
      />
    </>
  );
}
