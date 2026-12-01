import { useRef, useState, type FormEvent } from "react";
import { useReveals } from "../lib/hooks";
import { Link } from "../lib/router";
import { SITE, waLink } from "../data/site";
import { WaIcon } from "../components/WhatsAppButton";
import { services } from "../data/services";

type Errors = Partial<Record<string, string>>;
const REQUIRED: [string, string][] = [["name", "Your name"], ["projectType", "Type of work"], ["location", "Place"], ["message", "Message"]];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  const [errors, setErrors] = useState<Errors>({});
  const [wa, setWa] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const errs: Errors = {};
    for (const [k, label] of REQUIRED) if (!d[k]?.trim()) errs[k] = `${label} is required.`;
    setErrors(errs);
    if (Object.keys(errs).length) {
      (form.querySelector(`[name="${Object.keys(errs)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    const text = `Hello HAMI ESTUDIO, I would like to discuss a project.\n\nName: ${d.name.trim()}\nType of work: ${d.projectType}\nPlace: ${d.location.trim()}\nMessage: ${d.message.trim()}`.slice(0, 1500);
    const url = waLink(text);
    setWa(url);
    form.reset();
    if (!window.open(url, "_blank", "noopener")) window.location.href = url;
  }

  const err = (k: string) => errors[k] && <p className="field__err" id={`${k}-e`}>{errors[k]}</p>;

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
              <li><span>Facebook</span><a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer">HAMI ESTUDIO on Facebook</a></li>
              <li>
                <span>Service locations</span>
                <b>{SITE.contactLocations.join(" · ")}</b>
                <em className="loc-links"><Link href="/architects-in-lahore">Architects in Lahore</Link> · <Link href="/architects-in-gujrat">Architects in Gujrat</Link></em>
              </li>
            </ul>
            <div className="contact__btns" data-reveal>
              <a className="btn btn--wa" href={waLink()} target="_blank" rel="noopener noreferrer"><WaIcon size={18} /> CHAT ON WHATSAPP</a>
              <a className="btn btn--dark" href={`mailto:${SITE.email}`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg> EMAIL US</a>
            </div>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate data-reveal>
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} />
              {err("name")}
            </div>
            <div className="field">
              <label htmlFor="projectType">Type of work</label>
              <select id="projectType" name="projectType" defaultValue="" aria-invalid={!!errors.projectType}>
                <option value="" disabled>Select…</option>
                {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                <option>Other</option>
              </select>
              {err("projectType")}
            </div>
            <div className="field">
              <label htmlFor="location">Place</label>
              <input id="location" name="location" autoComplete="address-level2" placeholder="City or area" aria-invalid={!!errors.location} />
              {err("location")}
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={4} aria-invalid={!!errors.message} />
              {err("message")}
            </div>
            <button className="btn btn--wa btn--full" type="submit"><WaIcon size={18} /> SEND INQUIRY</button>
            <p className="form__note">This opens WhatsApp with your message ready. Just press Send.</p>
            {wa && <p className="form__note" role="status">WhatsApp did not open? <a href={wa} target="_blank" rel="noopener noreferrer">Tap here</a>.</p>}
          </form>
        </div>
      </section>
    </main>
  );
}
