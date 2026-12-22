import { NextResponse } from "next/server";
import { CONTACT } from "@/lib/content";

// Receives both website forms. Delivery is switched on by environment variables set in Vercel:
//   RESEND_API_KEY        send the enquiry by email through Resend
//   ENQUIRY_FROM          a sender on a domain verified in Resend, e.g. "Website <website@kaliconstruction.co.uk>"
//   ENQUIRY_TO            optional, defaults to the public contact address
//   ENQUIRY_WEBHOOK_URL   optional, also post the enquiry to n8n or a CRM
// With neither set, it answers 503 and the form offers a pre-filled email instead.
export const runtime = "nodejs";

const FIELDS: Record<string, string> = {
  service: "Service", help: "Help needed with", looking: "Looking for", sites: "Properties or sites", where: "Location",
  name: "Name", company: "Company", phone: "Phone", email: "Email", postcode: "Postcode", message: "Details",
};
const MAX_BYTES = 4 * 1024 * 1024;
const MAX_FILES = 8;
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

// Best-effort flood limit (per server instance): 5 enquiries per address in 10 minutes.
const seen = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (seen.get(ip) || []).filter((t) => now - t < 600_000);
  recent.push(now);
  seen.set(ip, recent);
  if (seen.size > 5000) seen.clear();
  return recent.length > 5;
}

const reply = (status: number, error?: string) => NextResponse.json(error ? { ok: false, error } : { ok: true }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return reply(403, "Not allowed.");

  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO, ENQUIRY_WEBHOOK_URL } = process.env;
  const canEmail = Boolean(RESEND_API_KEY && ENQUIRY_FROM);
  if (!canEmail && !ENQUIRY_WEBHOOK_URL) return reply(503, "not-configured");

  if (Number(req.headers.get("content-length") || 0) > MAX_BYTES + 100_000) return reply(413, "Those files are too large. Please send fewer or smaller photos.");
  let form: FormData;
  try { form = await req.formData(); } catch { return reply(400, "We could not read that enquiry."); }

  if (String(form.get("website") || "")) return reply(200); // hidden field only bots fill in

  const kind = form.get("form") === "commercial" ? "commercial" : "quote";
  const data: Record<string, string> = {};
  for (const key of Object.keys(FIELDS)) {
    const value = String(form.get(key) || "").trim().slice(0, key === "message" ? 4000 : 200);
    if (value) data[key] = value;
  }
  if (!data.name || !EMAIL.test(data.email || "")) return reply(400, "Please add your name and a valid email address.");
  if (kind === "quote" && (!data.phone || !data.postcode || !data.service)) return reply(400, "Please complete the service, phone and postcode.");

  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown")) return reply(429, "Too many enquiries. Please call or WhatsApp us.");

  const files = form.getAll("files").filter((f): f is File => typeof f !== "string" && f.size > 0).slice(0, MAX_FILES);
  if (files.reduce((n, f) => n + f.size, 0) > MAX_BYTES) return reply(413, "Those files are too large. Please send fewer or smaller photos.");
  if (files.some((f) => !/\.(jpe?g|png|webp|heic|heif|pdf|docx?|xlsx?)$/i.test(f.name))) return reply(400, "Please attach photos, PDFs or Office documents only.");

  const subject = `New ${kind === "commercial" ? "commercial enquiry" : "quote request"}: ${data.name}`.replace(/[\r\n]+/g, " ");
  const text = Object.entries(data).map(([k, v]) => `${FIELDS[k]}: ${v}`).join("\n");

  let delivered = false;
  if (canEmail) {
    try {
      const attachments = await Promise.all(files.map(async (f) => ({ filename: f.name.replace(/[^\w.\- ]/g, "_"), content: Buffer.from(await f.arrayBuffer()).toString("base64") })));
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: ENQUIRY_FROM, to: [ENQUIRY_TO || CONTACT.email], reply_to: data.email, subject, text, attachments }),
      });
      if (res.ok) delivered = true;
      else console.error("Resend rejected the enquiry", res.status);
    } catch (e) { console.error("Resend request failed", e); }
  }
  if (ENQUIRY_WEBHOOK_URL) {
    try {
      const res = await fetch(ENQUIRY_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ form: kind, ...data, files: files.map((f) => f.name), receivedAt: new Date().toISOString() }) });
      if (res.ok) delivered = true;
      else console.error("Webhook rejected the enquiry", res.status);
    } catch (e) { console.error("Webhook request failed", e); }
  }
  return delivered ? reply(200) : reply(502, "Something went wrong sending that. Please try again or call us.");
}
