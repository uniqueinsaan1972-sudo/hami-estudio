/**
 * POST /api/contact  (Vercel serverless function)
 * Sends the inquiry to the studio inbox via Resend and a WhatsApp Business
 * Cloud API template notification. All credentials live in environment variables.
 */
interface Req {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}
interface Res {
  status(code: number): Res;
  setHeader(name: string, value: string): Res;
  json(body: unknown): void;
}

const env = (k: string) => (process.env[k] ?? "").trim();

const FIELDS = ["name", "email", "phone", "projectType", "location", "area", "message"] as const;
type Field = (typeof FIELDS)[number];
const REQUIRED: Field[] = ["name", "email", "phone", "projectType", "message"];
const LABEL: Record<Field, string> = {
  name: "Full name",
  email: "Email",
  phone: "Phone",
  projectType: "Project type",
  location: "Location",
  area: "Estimated area",
  message: "Message",
};
const MAX = { name: 120, email: 160, phone: 40, projectType: 80, location: 160, area: 80, message: 4000 } as const;

const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();

async function sendEmail(d: Record<Field, string>): Promise<void> {
  const rows = FIELDS.filter((f) => d[f])
    .map((f) => `<tr><td style="padding:6px 12px;color:#6c6358">${LABEL[f]}</td><td style="padding:6px 12px">${esc(d[f]).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env("CONTACT_FROM_EMAIL") || "Hami Estudio <onboarding@resend.dev>",
      to: [env("CONTACT_TO_EMAIL") || "Hami.estudio1@gmail.com"],
      reply_to: d.email,
      subject: `New inquiry: ${oneLine(d.projectType)} — ${oneLine(d.name)}`,
      html: `<h2 style="font-family:Georgia,serif">New project inquiry</h2><table>${rows}</table>`,
      text: FIELDS.filter((f) => d[f]).map((f) => `${LABEL[f]}: ${d[f]}`).join("\n"),
    }),
  });
  if (!r.ok) throw new Error(`email ${r.status}`);
}

async function sendWhatsApp(d: Record<Field, string>): Promise<void> {
  const clip = (s: string) => oneLine(s).slice(0, 60) || "-";
  const r = await fetch(`https://graph.facebook.com/v20.0/${env("WHATSAPP_PHONE_NUMBER_ID")}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env("WHATSAPP_TOKEN")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: env("WHATSAPP_TO"),
      type: "template",
      template: {
        name: env("WHATSAPP_TEMPLATE_NAME"),
        language: { code: env("WHATSAPP_TEMPLATE_LANG") || "en" },
        components: [
          {
            type: "body",
            parameters: [d.name, d.projectType, d.location, d.phone].map((t) => ({ type: "text", text: clip(t) })),
          },
        ],
      },
    }),
  });
  if (!r.ok) throw new Error(`whatsapp ${r.status}`);
}

export default async function handler(req: Req, res: Res): Promise<void> {
  try {
    await run(req, res);
  } catch (e) {
    console.error("contact handler crashed:", (e as Error)?.message);
    res.status(500).json({ error: "We could not send your inquiry right now. Please use WhatsApp or email." });
  }
}

async function run(req: Req, res: Res): Promise<void> {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const fwd = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "Too many requests. Please try again later." });

  let raw: Record<string, unknown>;
  try {
    raw = (typeof req.body === "string" ? JSON.parse(req.body) : req.body) as Record<string, unknown>;
    if (!raw || typeof raw !== "object") throw new Error();
  } catch {
    return res.status(400).json({ error: "Invalid request." });
  }
  // Honeypot: pretend success so bots learn nothing.
  if (typeof raw.company === "string" && raw.company.trim()) return res.status(200).json({ ok: true });

  const d = {} as Record<Field, string>;
  const fields: Record<string, string> = {};
  for (const f of FIELDS) {
    const v = typeof raw[f] === "string" ? (raw[f] as string).trim() : "";
    d[f] = v.slice(0, MAX[f]);
    if (REQUIRED.includes(f) && !d[f]) fields[f] = `${LABEL[f]} is required.`;
  }
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) fields.email = "Enter a valid email address.";
  if (d.phone && d.phone.replace(/\D/g, "").length < 7) fields.phone = "Enter a valid phone number.";
  if (Object.keys(fields).length) return res.status(400).json({ error: "Please check the highlighted fields.", fields });

  const emailOn = !!env("RESEND_API_KEY");
  const waOn = !!(env("WHATSAPP_TOKEN") && env("WHATSAPP_PHONE_NUMBER_ID") && env("WHATSAPP_TEMPLATE_NAME"));
  if (!emailOn && !waOn) {
    console.error("contact: neither RESEND_API_KEY nor WhatsApp variables are set in this deployment");
    return res.status(503).json({ error: "The inquiry service is not configured yet. Please use WhatsApp or email." });
  }

  const [email, wa] = await Promise.allSettled([emailOn ? sendEmail(d) : Promise.reject(new Error("off")), waOn ? sendWhatsApp(d) : Promise.reject(new Error("off"))]);
  if (email.status === "rejected" && emailOn) console.error("contact email failed:", (email.reason as Error).message);
  if (wa.status === "rejected" && waOn) console.error("contact whatsapp failed:", (wa.reason as Error).message);

  // Success when at least one channel actually delivered the inquiry.
  if (email.status === "fulfilled" || wa.status === "fulfilled") return res.status(200).json({ ok: true });
  return res.status(502).json({ error: "We could not send your inquiry right now." });
}
