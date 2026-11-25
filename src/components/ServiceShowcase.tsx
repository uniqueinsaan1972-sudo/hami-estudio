import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { gsap } from "../lib/gsap";
import { Link, useRoute } from "../lib/router";
import { prefersReducedMotion, useMediaQuery } from "../lib/hooks";
import type { Service } from "../data/types";
import { Picture } from "./Picture";
import { Arrow } from "./Hero";

/** Featured services: editorial 3D gallery. Centre panel sharp, neighbours smaller and dimmed. Swipe on touch. */
export function ServiceShowcase({ items }: { items: Service[] }) {
  const desktop = useMediaQuery("(min-width: 900px)");
  const { navigate } = useRoute();
  const [active, setActive] = useState(0);
  const info = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, down: false, moved: false });
  const n = items.length;
  const go = useCallback((i: number) => setActive(Math.max(0, Math.min(n - 1, i))), [n]);

  useEffect(() => {
    if (prefersReducedMotion() || !info.current) return;
    gsap.fromTo(info.current.querySelectorAll("[data-t]"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.6, ease: "power3.out", overwrite: true });
  }, [active]);

  const down = (e: PointerEvent) => { drag.current = { x: e.clientX, down: true, moved: false }; };
  const up = (e: PointerEvent) => {
    if (!drag.current.down) return;
    drag.current.down = false;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 40) { drag.current.moved = true; go(active + (dx < 0 ? 1 : -1)); }
  };

  const s = items[active];
  return (
    <div className="ss" role="region" aria-roledescription="carousel" aria-label="Featured services">
      <div className="ss__info" ref={info} aria-live="polite">
        <span className="ss__num" data-t>{String(active + 1).padStart(2, "0")}<i> / {String(n).padStart(2, "0")}</i></span>
        <span className="eyebrow" data-t>{s.category}</span>
        <h3 className="ss__title" data-t>{s.title}</h3>
        <p className="ss__desc" data-t>{s.short}</p>
        <Link href={`/services/${s.slug}`} className="link-arrow" data-t>Explore service <Arrow /></Link>
        <div className="cf__ctrl ss__ctrl">
          <button className="icon-btn" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous service"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6" /></svg></button>
          <button className="icon-btn" onClick={() => go(active + 1)} disabled={active === n - 1} aria-label="Next service"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg></button>
        </div>
      </div>
      <div className="ss__stage" onPointerDown={down} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}>
        {items.map((it, i) => {
          const off = i - active;
          const abs = Math.abs(off);
          return (
            <div
              key={it.slug}
              className={`ss__slide${off === 0 ? " is-active" : ""}`}
              style={{
                transform: `translateX(calc(-50% + ${off * (desktop ? 60 : 62)}%)) translateZ(${-abs * 130}px) rotateY(${off * -16}deg) scale(${off === 0 ? 1 : 0.82})`,
                opacity: abs > 1 ? 0 : 1,
                zIndex: 10 - abs,
                pointerEvents: abs > 1 ? "none" : "auto",
              }}
              aria-hidden={off !== 0}
              onClick={() => { if (drag.current.moved) return; off === 0 ? navigate(`/services/${it.slug}`) : go(i); }}
            >
              <Picture image={it.image} variant={i} sizes="(min-width: 900px) 40vw, 76vw" />
              <span className="ss__tag" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
