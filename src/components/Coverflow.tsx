import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link, useRoute } from "../lib/router";
import { useMediaQuery } from "../lib/hooks";
import type { ImageAsset } from "../data/types";
import { Picture } from "./Picture";
import { Arrow } from "./Hero";

export interface CarouselItem {
  id: string;
  title: string;
  location: string;
  category: string;
  href: string;
  image?: ImageAsset;
}

/** 3D coverflow on desktop, native scroll-snap swipe carousel on mobile. */
export function Coverflow({ items }: { items: CarouselItem[] }) {
  const desktop = useMediaQuery("(min-width: 900px)");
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
      <div className="cf__stage" onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}>
        {items.map((it, i) => {
          const off = i - active;
          const abs = Math.abs(off);
          if (abs > 2) return null;
          const style = {
            transform: `translateX(${off * (desktop ? 62 : 54)}%) translateZ(${-abs * (desktop ? 160 : 110)}px) rotateY(${off === 0 ? 0 : off > 0 ? (desktop ? -38 : -30) : desktop ? 38 : 30}deg) scale(${off === 0 ? 1 : 0.84})`,
            opacity: abs === 2 ? 0.3 : abs === 1 ? 0.75 : 1,
            zIndex: 10 - abs,
          };
          return (
            <div
              key={it.id}
              className={`cf__slide${off === 0 ? " is-active" : ""}`}
              style={style}
              aria-hidden={off !== 0}
              onClick={() => {
                if (drag.current.moved) return;
                off === 0 ? navigate(it.href) : go(i);
              }}
            >
              <Picture image={it.image} variant={i} sizes="(min-width: 900px) 40vw, 80vw" />
            </div>
          );
        })}
      </div>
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
  );
}
