import { Link, useRoute } from "../lib/router";
import { NAV, SITE } from "../data/site";
import { Logo } from "./Header";

export function Footer() {
  const { path } = useRoute();
  const onContact = path.replace(/\/+$/, "") === "/contact";
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <Logo />
          <p className="footer__tag">{SITE.tagline}.</p>
          <p className="footer__muted">
            Architecture, interior and design studio creating thoughtful, timeless spaces.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="eyebrow">Explore</h2>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div>
          <h2 className="eyebrow">Contact</h2>
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          {!onContact && <p className="footer__loc">{SITE.locations.join(", ")}, {SITE.country}</p>}
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram {SITE.instagramHandle}
          </a>
        </div>
      </div>
      <div className="wrap footer__base">
        <span>© {new Date().getFullYear()} HAMI ESTUDIO. All rights reserved.</span>
      </div>
    </footer>
  );
}
