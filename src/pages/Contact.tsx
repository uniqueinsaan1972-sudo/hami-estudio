import { useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { useReveals } from "../lib/hooks";
import { useSeo } from "../lib/seo";
import { SITE, waLink } from "../data/site";
import { WaIcon } from "../components/WhatsAppButton";
import { services } from "../data/services";

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<string, string>>;

const REQUIRED = ["name", "email", "phone", "projectType", "location", "message"] as const;
const LABELS: Record<string, string> = {
  name: "Full name",
  email: "Email",
  phone: "Phone number",
  projectType: "Project type",
  location: "Location",
  message: "Message",
};

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  useSeo("Contact", "Contact HAMI ESTUDIO by phone, WhatsApp, email or the project inquiry form. Serving Lahore, Islamabad and Gujrat.");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const errs: Errors = {};
    for (const k of REQUIRED) if (!data[k]?.trim()) errs[k] = `${LABELS[k]} is required.`;
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Enter a valid email address.";
    if (data.phone && data.phone.replace(/\D/g, "").length < 7) errs.phone = "Enter a valid phone number.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      (form.querySelector(`[name="${Object.keys(errs)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: Errors };
      if (!res.ok) {
        if (json.fields) setErrors(json.fields);
        setServerMsg(json.error ?? `The inquiry service did not respond correctly (error ${res.status}).`);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setServerMsg("Network error. Please check your connection.");
      setStatus("error");
    }
  }

  const field = (name: string, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {optional && <span> (optional)</span>}
      </label>
      <input id={name} name={name} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-e` : undefined} {...props} />
      {errors[name] && <p className="field__err" id={`${name}-e`}>{errors[name]}</p>}
    </div>
  );

  return (
    <main ref={ref} className="page-top">
      <section className="section">
        <div className="wrap contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="h1" data-words>Start a project.</h1>
            <p className="lead" data-reveal>Tell us about your space. We usually reply within one working day.</p>
            <ul className="cinfo" data-reveal>
              <li><span>Phone / WhatsApp</span><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></li>
              <li><span>Email</span><a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><span>Instagram</span><a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">{SITE.instagramHandle}</a></li>
              <li><span>Service locations</span><b>{SITE.locations.join(", ")}, {SITE.country}</b></li>
            </ul>
            <div className="contact__btns" data-reveal>
              <a className="btn btn--wa" href={waLink()} target="_blank" rel="noopener noreferrer"><WaIcon size={18} /> CHAT ON WHATSAPP</a>
              <a className="btn btn--dark" href={`mailto:${SITE.email}`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg> EMAIL US</a>
            </div>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate data-reveal>
            {status === "success" ? (
              <div className="form__ok" role="status">
                <h2 className="h3">Thank you — your inquiry has been sent.</h2>
                <p>We will contact you shortly.</p>
                <button type="button" className="btn btn--dark" onClick={() => setStatus("idle")}>SEND ANOTHER</button>
              </div>
            ) : (
              <>
                {field("name", "Full name", { autoComplete: "name", required: true })}
                {field("email", "Email", { type: "email", autoComplete: "email", required: true, inputMode: "email" })}
                {field("phone", "Phone number", { type: "tel", autoComplete: "tel", required: true, inputMode: "tel" })}
                <div className="field">
                  <label htmlFor="projectType">Project type</label>
                  <select id="projectType" name="projectType" defaultValue="" required aria-invalid={!!errors.projectType}>
                    <option value="" disabled>Select…</option>
                    {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                    <option>Other</option>
                  </select>
                  {errors.projectType && <p className="field__err">{errors.projectType}</p>}
                </div>
                {field("location", "Project location", { autoComplete: "address-level2", required: true })}
                {field("area", "Estimated project area", { placeholder: "e.g. 10 marla / 2,500 sq ft" }, true)}
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} required aria-invalid={!!errors.message} />
                  {errors.message && <p className="field__err">{errors.message}</p>}
                </div>
                <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <button className="btn btn--dark btn--full" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "SENDING…" : "SEND INQUIRY"}
                </button>
                {status === "error" && (
                  <p className="field__err" role="alert">
                    {serverMsg} You can also <a href={waLink()}>message us on WhatsApp</a> or email {SITE.email}.
                  </p>
                )}
              </>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
