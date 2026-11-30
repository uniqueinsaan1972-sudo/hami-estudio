import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link, useRoute } from "../lib/router";
import type { ImageAsset } from "../data/types";
import { Picture } from "./Picture";
import { Arrow } from "./Hero";
import { Typewriter } from "./Typewriter";

export interface CarouselItem {
  id: string;
  title: string;
  location: string;
  category: string;
  href: string;
  image?: ImageAsset;
}

/** Calm cross-fading carousel: one large photograph at a time, swipe or use the arrows. */
export function Coverflow({ items }: { items: CarouselItem[] }) {
  const { navigate } = useRoute();
  const [active, setActive] = useState(Math.min(2, Math.floor(items.length / 2)));
  const drag = useRef({ x: 0, moved: false, down: false });
  const n = items.length;

  const go = useCallback((i: number) => setActive(Math.max(0, Math.min(n - 1, i))), [n]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  };
  const down = (e: PointerEvent) => {
    drag.current = { x: e.clientX, moved: false, down: true };
  };
  const up = (e: PointerEvent) => {
    if (!drag.current.down) return;
    const dx = e.clientX - drag.current.x;
    drag.current.down = false;
    if (Math.abs(dx) > 50) {
      drag.current.moved = true;
      go(active + (dx < 0 ? 1 : -1));
    }
  };

  const current = items[active];

  return (
    <div className="cf" role="region" aria-roledescription="carousel" aria-label="Featured projects" tabIndex={0} onKeyDown={onKey}>
      <div className="cf__stage imgrev" onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}>
        {items.map((it, i) => (
          <div
            key={it.id}
            className={`cf__slide${i === active ? " is-active" : ""}`}
            aria-hidden={i !== active}
            onClick={() => {
              if (drag.current.moved) return;
              if (i === active) navigate(it.href);
            }}
          >
            <Picture image={it.image} variant={i} sizes="(min-width: 900px) 56vw, 100vw" />
          </div>
        ))}
        <span className="cap" key={current.id}><Typewriter text={current.title} delay={350} /></span>
      </div>
      <div className="cf__side">
        <div className="cf__info" aria-live="polite">
          <span className="eyebrow">{current.category}</span>
          <h3>{current.title}</h3>
          <p>{current.location}</p>
          <Link href={current.href} className="link-arrow">
            View project <Arrow />
          </Link>
        </div>
        <div className="cf__ctrl">
          <button className="icon-btn" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous project">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6" /></svg>
          </button>
          <span className="cf__count" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <button className="icon-btn" onClick={() => go(active + 1)} disabled={active === n - 1} aria-label="Next project">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
