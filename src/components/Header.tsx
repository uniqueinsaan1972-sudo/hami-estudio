import { LogoMark } from "./LogoMark";
import { useEffect, useRef, useState } from "react";
import { Link, useRoute } from "../lib/router";
import { NAV } from "../data/site";

export function Logo() {
  return (
    <span className="logo">
      <LogoMark className="logo__mark" />
      <span className="logo__text">HAMI ESTUDIÓ</span>
    </span>
  );
}

export function Header({ overHero }: { overHero: boolean }) {
  const { path } = useRoute();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number; on: boolean } | null>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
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

  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
  const moveTo = (el: HTMLElement) => {
    const nav = navRef.current;
    if (!nav) return;
    const a = el.getBoundingClientRect();
    const b = nav.getBoundingClientRect();
    setPill({ x: a.left - b.left, w: a.width, on: true });
  };

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}${overHero ? " is-hero" : ""}`}>
      <div className="header__bar">
        <Link href="/" aria-label="HAMI ESTUDIO home" className="header__brand">
          <LogoMark className="logo__mark" />
        </Link>

        <nav ref={navRef} className="header__nav" aria-label="Primary" onMouseLeave={() => setPill((p) => (p ? { ...p, on: false } : p))}>
          <span
            className="header__pill"
            aria-hidden="true"
            style={pill ? { width: pill.w, transform: `translateX(${pill.x}px)`, opacity: pill.on ? 1 : 0 } : undefined}
          />
          {NAV.slice(1, 4).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              onMouseEnter={(e) => moveTo(e.currentTarget)}
              onFocus={(e) => moveTo(e.currentTarget)}
              onBlur={() => setPill((p) => (p ? { ...p, on: false } : p))}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="header__cta">
          <span>Start a project</span>
          <i aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </i>
        </Link>

        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu-panel"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-btn__l" aria-hidden="true">
            <i />
            <i />
          </span>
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
