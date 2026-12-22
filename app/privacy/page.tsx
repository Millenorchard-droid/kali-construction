import type { Metadata } from "next";
import { CONTACT } from "@/lib/content";

// Draft. The client must confirm the legal company name, address and retention period before launch.
export const metadata: Metadata = { title: "Privacy Policy | Kali Construction", description: "How Kali Construction uses the information you send us.", alternates: { canonical: "/privacy" } };

const SECTIONS: [string, string][] = [
  ["Who we are", "Kali Construction provides property repairs, maintenance and construction services. We are responsible for the personal information you send us through this website."],
  ["What we collect", "When you use a form we collect what you enter: your name, phone number, email address, company name, postcode or location, details of the job and any photos or documents you attach. If you call, email or message us on WhatsApp, we receive what you send."],
  ["Why we use it", "We use it to reply to your enquiry, prepare a quote, arrange and carry out work, and keep the records we are required to keep. We rely on taking steps at your request before a contract, performing that contract, our legitimate interest in answering enquiries, and legal obligations."],
  ["Who sees it", "Our team and the trades involved in your job. Our website host and email providers process it for us. WhatsApp messages are also handled by Meta under its own privacy terms. We do not sell your information."],
  ["How long we keep it", "Only for as long as we need it for your enquiry or job, or as long as the law requires for business records."],
  ["Cookies", "This website does not use advertising or analytics cookies."],
  ["Your rights", "You can ask to see, correct, delete or restrict the information we hold about you, or object to how we use it. If you are unhappy with our response you can complain to the Information Commissioner’s Office at ico.org.uk."],
];

export default function Privacy() {
  return (
    <section className="section" style={{ maxWidth: 800 }}>
      <h1 className="hd tight" style={{ fontSize: "clamp(2.2rem, 5vw, 3.2rem)", marginBottom: 28 }}>Privacy policy.</h1>
      {SECTIONS.map(([h, body]) => (
        <div key={h} className="svc-faq"><h3>{h}</h3><p>{body}</p></div>
      ))}
      <div className="svc-faq"><h3>Contact</h3><p>Email <a href={`mailto:${CONTACT.email}`} className="btn-ghost">{CONTACT.email}</a> or call {CONTACT.phoneDisplay}.</p></div>
    </section>
  );
}
