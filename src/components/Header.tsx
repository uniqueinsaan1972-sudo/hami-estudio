import { MARK } from "../data/hero";
import { useEffect, useState } from "react";
import { Link, useRoute } from "../lib/router";
import { NAV } from "../data/site";

export function Logo() {
  return (
    <span className="logo">
      <img src={MARK.src} width={MARK.width} height={MARK.height} alt="" className="logo__mark" />
      <span className="logo__text">HAMI ESTUDIO</span>
    </span>
  );
}

export function Header({ overHero }: { overHero: boolean }) {
  const { path } = useRoute();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const solid = scrolled || !overHero || open;
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  return (
    <header className={`header${solid ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="header__bar">
        <Link href="/" aria-label="HAMI ESTUDIO home">
          <Logo />
        </Link>
        <nav className="header__nav" aria-label="Primary">
          {NAV.slice(1, 4).map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn--light btn--sm">
            START A PROJECT
          </Link>
        </nav>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu-panel"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>
      <div id="menu-panel" className={`menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Menu">
          {NAV.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              tabIndex={open ? 0 : -1}
              aria-current={isActive(n.href) ? "page" : undefined}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
            >
              <span className="menu__n">0{i + 1}</span>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
