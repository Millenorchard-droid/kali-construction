import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center" }}>
      <h1 className="hd tight" style={{ fontSize: "clamp(2.2rem, 5vw, 3.2rem)", marginBottom: 16 }}>Page not found.</h1>
      <p style={{ color: "var(--graphite)", marginBottom: 28 }}>The page you were looking for has moved or does not exist.</p>
      <Link href="/" className="btn-filled">Back to the homepage →</Link>
    </section>
  );
}
