import Link from "@/components/SiteLink";
import { CONTACT } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="nav-logo" style={{ color: "#f6f6f4" }}>KALI</div>
            <p>Property repairs, maintenance and construction for homes and businesses.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link href="/services/repairs-and-maintenance">Repairs &amp; Maintenance</Link></li>
              <li><Link href="/services/kitchen-fitting">Kitchens &amp; Bathrooms</Link></li>
              <li><Link href="/services/renovations-and-refurbishments">Renovations</Link></li>
              <li><Link href="/services/extensions">Extensions</Link></li>
              <li><Link href="/services/plumbing-and-heating">Plumbing &amp; Heating</Link></li>
              <li><Link href="/services" className="accent">View All →</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/testimonials">Testimonials</Link></li>
              <li><Link href="/commercial">Commercial</Link></li>
            </ul>
          </div>
          <div>
            <h4>Areas we cover</h4>
            <ul>
              <li>London</li>
              <li>Greater London</li>
              <li>Selected areas in the UK</li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><a href={CONTACT.phoneHref}>Call {CONTACT.phoneDisplay}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="accent">WhatsApp Us →</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          © 2026 Kali Construction Ltd. | <Link href="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
