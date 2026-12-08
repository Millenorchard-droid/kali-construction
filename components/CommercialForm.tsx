"use client";

import { useState } from "react";
import { CALLBACK_TIMES, COMMERCIAL_OPTIONS, CONTACT } from "@/lib/content";
import { submitForm } from "@/lib/submit";

export default function CommercialForm() {
  const [help, setHelp] = useState(COMMERCIAL_OPTIONS.help[0]);
  const [looking, setLooking] = useState(COMMERCIAL_OPTIONS.looking[0]);
  const [sites, setSites] = useState(COMMERCIAL_OPTIONS.sites[0]);
  const [callback, setCallback] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "email" | "error">("idle");
  const [emailDraft, setEmailDraft] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (!String(fd.get("name") || "").trim() || !/^\S+@\S+\.\S+$/.test(String(fd.get("email") || ""))) {
      setError("Please add your name and a valid email address.");
      return;
    }
    setError("");
    fd.append("help", help); fd.append("looking", looking); fd.append("sites", sites);
    setState("sending");
    // With no webhook there is nowhere to send to, so offer a pre-filled email instead of claiming it was received.
    if (!process.env.NEXT_PUBLIC_FORM_WEBHOOK) {
      const value = (key: string) => String(fd.get(key) || "").trim() || "Not provided";
      const body = [
        `Help needed with: ${help}`,
        `Looking for: ${looking}`,
        `Properties or sites: ${sites}`,
        `Location: ${value("where")}`,
        `Name: ${value("name")}`,
        `Company: ${value("company")}`,
        `Phone: ${value("phone")}`,
        `Email: ${value("email")}`,
        `Preferred callback: ${callback || "Not specified"}`,
        `Details: ${value("message")}`,
      ].join("\n");
      setEmailDraft(`mailto:${CONTACT.email}?subject=${encodeURIComponent("Kali Construction commercial enquiry")}&body=${encodeURIComponent(body)}`);
      setState("email");
      return;
    }
    setState((await submitForm("commercial", fd)) ? "done" : "error");
  }

  if (state === "done") {
    return (
      <div className="card-white" style={{ padding: 40, textAlign: "center" }}>
        <div className="check-pop" style={{ width: 56, height: 56, borderRadius: 9999, background: "var(--lime)", border: 0, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16 }}>✓</div>
        <h3 className="hd tight" style={{ fontSize: 24, marginBottom: 8 }}>Enquiry received.</h3>
        <p style={{ color: "var(--graphite)", fontSize: 15 }}>We’ll be in touch during your preferred callback time.</p>
      </div>
    );
  }

  if (state === "email") {
    return (
      <div className="card-white quote-success" role="status">
        <h3 className="hd tight quote-email-title">Your email draft is ready.</h3>
        <p className="quote-email-copy">Open the draft, check the details and press send to make your enquiry. If you want to include photos or documents, attach them in your email app.</p>
        <a href={emailDraft} className="btn-filled full quote-submit">Open email draft →</a>
      </div>
    );
  }

  // One accordion row per question. All closed to start; the current choice shows on the row.
  const group = (id: string, label: string, opts: readonly string[], val: string, set: (v: string) => void, cols: number) => (
    <div className={`acc-item${open[id] ? " open" : ""}`}>
      <button type="button" id={`${id}-btn`} className="acc-btn" aria-expanded={Boolean(open[id])} aria-controls={`${id}-panel`} onClick={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}>
        <span>{label}</span>
        <span className="acc-side"><span>{val}</span><span className="acc-plus" aria-hidden="true">+</span></span>
      </button>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} className="acc-panel" hidden={!open[id]}>
        <div className={`opt-grid${opts.every((o) => o.length <= 5) ? " short" : ""}`} style={{ "--cols": cols } as React.CSSProperties}>
          {opts.map((o) => <button type="button" key={o} className={`opt${val === o ? " active" : ""}`} aria-pressed={val === o} onClick={() => { set(o); setOpen((s) => ({ ...s, [id]: false })); document.getElementById(`${id}-btn`)?.focus(); }}>{o}</button>)}
        </div>
      </div>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card-white commercial-form" style={{ padding: 28 }}>
      <div className="acc">
        {group("c-help", "What can we help you with?", COMMERCIAL_OPTIONS.help, help, setHelp, 4)}
        {group("c-looking", "What are you looking for?", COMMERCIAL_OPTIONS.looking, looking, setLooking, 3)}
        {group("c-sites", "How many properties or sites is this for?", COMMERCIAL_OPTIONS.sites, sites, setSites, 4)}
      </div>
      <div style={{ marginBottom: 16 }}>
        <label className="field-label" htmlFor="c-where">Where is the work needed?</label>
        <input id="c-where" name="where" className="field" placeholder="e.g. London, M40 corridor, or postcodes..." />
      </div>
      <div className="form-2col">
        <div><label className="field-label" htmlFor="c-name">Full name</label><input id="c-name" name="name" className="field" placeholder="Jane Smith" /></div>
        <div><label className="field-label" htmlFor="c-co">Company name</label><input id="c-co" name="company" className="field" placeholder="Acme Properties Ltd" /></div>
        <div><label className="field-label" htmlFor="c-ph">Phone number</label><input id="c-ph" name="phone" className="field" placeholder="07700 900000" /></div>
        <div><label className="field-label" htmlFor="c-em">Email address</label><input id="c-em" name="email" type="email" className="field" placeholder="jane@company.com" /></div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label className="field-label" htmlFor="c-cb">Preferred Callback Time</label>
        <select id="c-cb" name="callback" className={`field${callback ? "" : " is-empty"}`} value={callback} onChange={(e) => setCallback(e.target.value)}>
          <option value="" disabled>Select a time</option>
          {CALLBACK_TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label className="field-label" htmlFor="c-msg">Tell us what you need</label>
        <textarea id="c-msg" name="message" rows={4} className="field" placeholder="Tell us what you need..." style={{ resize: "vertical" }} />
      </div>
      <div style={{ marginBottom: 24 }}>
        <label className="field-label" htmlFor="c-files">Upload photos or documents (optional)</label>
        <input id="c-files" name="files" type="file" multiple className="field" />
      </div>
      {(error || state === "error") && <p className="field-error" style={{ marginBottom: 12 }}>{error || "Something went wrong sending that. Please try again or call us."}</p>}
      <button type="submit" className="btn-filled full" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send Enquiry →"}</button>
    </form>
  );
}
