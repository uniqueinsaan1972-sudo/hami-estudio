import { useState, type FormEvent } from "react";
import { Link } from "../lib/router";
import { NAV, SITE } from "../data/site";
import { Logo3D } from "./Logo3D";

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

      <div className="wrap fx">
        <form className="fx__news" onSubmit={subscribe} noValidate>
          <label htmlFor="fx-email">Sign up for our newsletter</label>
          <div className="fx__row">
            <input id="fx-email" type="email" name="email" autoComplete="email" placeholder="info@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" className="btn btn--light">Submit</button>
          </div>
          {msg && <p className={`ft__msg${msg.ok ? "" : " is-err"}`} role="status">{msg.text}</p>}
        </form>

        <div className="fx__cols">
          <nav className="fx__col" aria-label="Pages">
            <h2 className="ft__h">Pages</h2>
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </nav>
          <div className="fx__col">
            <h2 className="ft__h">Social</h2>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={`mailto:${SITE.email}`}>Email</a>
            <a href={`tel:${SITE.phoneTel}`}>Call</a>
          </div>
          <div className="fx__col">
            <h2 className="ft__h">Start a project</h2>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            <Link href="/contact" className="btn btn--light fx__btn">Start a project</Link>
          </div>
        </div>

        <p className="fx__loc">{SITE.locations.join(" · ")}</p>

        <div className="fx__base">
          <span>© HAMI ESTUDIO. All rights reserved.</span>
          <span className="ft__legal">
            <a href="https://saudarchitects.com/term-and-condition" target="_blank" rel="noopener noreferrer">Terms and Conditions</a>
            <a href="https://saudarchitects.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
