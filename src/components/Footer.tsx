import { Link } from "../lib/router";
import { NAV, SITE } from "../data/site";
import { Logo3D } from "./Logo3D";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <nav aria-label="Footer">
          <h2 className="eyebrow">Explore</h2>
          {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <div>
          <h2 className="eyebrow">Contact</h2>
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram {SITE.instagramHandle}</a>
        </div>
      </div>
      <Logo3D />
      <div className="wrap footer__base">
        <span>© HAMI ESTUDIO. All rights reserved.</span>
      </div>
    </footer>
  );
}
