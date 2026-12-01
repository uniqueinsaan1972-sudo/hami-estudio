import { useState, type FormEvent } from "react";
import { Link } from "../lib/router";
import { NAV, SITE } from "../data/site";
import { Logo3D } from "./Logo3D";
import "../styles/updates.css";

const STATS = [
  { v: "100+", l: "Projects Delivered" },
  { v: "6+", l: "Years of Experience" },
  { v: "2M+", l: "sqf. Project Area in hand" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  function subscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setMsg({ ok: false, text: "Please enter a valid email address." }); return; }
    const body = `Please add this email to the HAMI ESTUDIO newsletter: ${email.trim()}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Newsletter sign-up")}&body=${encodeURIComponent(body)}`;
    setMsg({ ok: true, text: "Thank you. Your email app will open to confirm your sign-up." });
    setEmail("");
  }
  return (
    <footer className="footer">
      <div className="wrap fstats">
        <div className="fstats__logo"><Logo3D /></div>
        {STATS.map((s) => (
          <div key={s.l}><span className="fstats__v">{s.v}</span><span className="fstats__l">{s.l}</span></div>
        ))}
      </div>

      <div className="wrap fz">
        <div className="fz__brand">
          <Link href="/" aria-label="HAMI ESTUDIO home">
            <img src="/hami-wordmark.webp" alt="HAMI ESTUDIÓ" width={715} height={84} loading="lazy" decoding="async" />
          </Link>
          <p>Timeless by design.</p>
        </div>

        <div className="fz__links">
          <nav aria-label="Pages">
            <p className="fz__h">Pages</p>
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </nav>
          <div>
            <p className="fz__h">Social</p>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={`mailto:${SITE.email}`}>Email</a>
            <a href={`tel:${SITE.phoneTel}`}>Call</a>
          </div>
        </div>

        <form className="fz__news" onSubmit={subscribe} noValidate>
          <label htmlFor="fz-email">Sign up for our newsletter</label>
          <div className="fz__row">
            <input id="fz-email" type="email" name="email" autoComplete="email" placeholder="info@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" className="btn btn--light">Submit</button>
          </div>
          {msg && <p className={`ft__msg${msg.ok ? "" : " is-err"}`} role="status">{msg.text}</p>}
        </form>
      </div>

      <div className="wrap fz__base">
        <span>© {new Date().getFullYear()} HAMI ESTUDIO. All rights reserved.</span>
        <span className="fz__legal">
          <Link href="/terms">Terms and Conditions</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/faq">FAQ</Link>
        </span>
      </div>
    </footer>
  );
}
