import { Link } from "../lib/router";
import { NAV, SITE } from "../data/site";
import { Logo3D } from "./Logo3D";
import { LogoMark } from "./LogoMark";

const STATS = [
  { v: "100+", l: "Projects Delivered" },
  { v: "6+", l: "Years of Experience" },
  { v: "2M+", l: "sqf. Project Area in hand" },
];

export function Footer() {
  return (
    <footer className="footer">
      <Logo3D />
      <div className="wrap fstats">
        {STATS.map((s) => (
          <div key={s.l}><span className="fstats__v">{s.v}</span><span className="fstats__l">{s.l}</span></div>
        ))}
      </div>

      <div className="wrap ft">
        <div className="ft__brand">
          <Link href="/" className="ft__logo" aria-label="HAMI ESTUDIO home">
            <LogoMark className="ft__mark" />
            <span className="ft__name">HAMI ESTUDIO</span>
          </Link>
          <p className="ft__tag">Timeless by design.</p>
          <p className="ft__loc">{SITE.locations.join(" · ")}</p>
        </div>

        <nav className="ft__col" aria-label="Pages">
          <h2 className="ft__h">Pages</h2>
          {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>

        <div className="ft__col">
          <h2 className="ft__h">Social</h2>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={`mailto:${SITE.email}`}>Email</a>
          <a href={`tel:${SITE.phoneTel}`}>Call</a>
        </div>

        <div className="ft__col ft__cta">
          <h2 className="ft__h">Start a project</h2>
          <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          <Link href="/contact" className="btn btn--light ft__btn">Start a project</Link>
        </div>
      </div>

      <div className="wrap ft__base">
        <span>© {new Date().getFullYear()} HAMI ESTUDIO. All rights reserved.</span>
        <span>Architecture · Interior · Landscape</span>
      </div>
    </footer>
  );
}
