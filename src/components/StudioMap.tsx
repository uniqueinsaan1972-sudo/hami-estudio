import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/hooks";
import { Link } from "../lib/router";
import { Arrow } from "./Hero";
import { PakistanMap } from "./PakistanMap";
import { STOPS as CITIES } from "../data/pakistan-map";

/** Share of the route already drawn when each city is reached (by real distance), so dots pop exactly as the line arrives. */
const ROUTE_AT = (() => {
  const d = CITIES.map((c, i) => (i ? Math.hypot(c.x - CITIES[i - 1].x, c.y - CITIES[i - 1].y) : 0));
  const total = d.reduce((a, b) => a + b, 0);
  let acc = 0;
  return d.map((x) => (acc += x) / total);
})();
const ROUTE_TIME = 3.2;

const FACTS = [
  { v: "05", l: "Cities we work in", d: "Murree, Islamabad, Gujrat, Lahore and Karachi" },
  { v: "02", l: "Founders", d: "Hammad Mir & Mahin Ali Mir" },
  { v: "09", l: "Design services", d: "Architecture, interiors, landscape, 3D and more" },
  { v: "04", l: "Steps, idea to handover", d: "Discovery, design, review, delivery" },
];

/** Simple studio facts: a small map where the five cities connect, next to four plain facts. */
export function StudioMap() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      const cities = gsap.utils.toArray<SVGGElement>(".mp__city");
      cities.forEach((c) => gsap.set(c, { scale: 0, opacity: 0, svgOrigin: `${c.dataset.x} ${c.dataset.y}` }));
      gsap.set(".mp__land", { strokeDashoffset: 1, fillOpacity: 0 });
      gsap.set(".mp__route", { strokeDashoffset: 1 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
      tl.to(".mp__land", { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" })
        .to(".mp__land", { fillOpacity: 1, duration: 0.8 }, "-=0.7")
        .addLabel("route", "-=0.2")
        .to(".mp__route", { strokeDashoffset: 0, duration: ROUTE_TIME, ease: "none" }, "route");
      cities.forEach((c, i) => {
        tl.to(c, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" }, `route+=${(ROUTE_AT[i] * ROUTE_TIME).toFixed(2)}`);
      });
      gsap.from(".mp__row", { opacity: 0, y: 22, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: ".mp__list", start: "top 85%", once: true } });
      gsap.utils.toArray<HTMLElement>(".mp__v").forEach((el) => {
        const target = parseInt(el.textContent ?? "0", 10);
        const o = { n: 0 };
        el.textContent = "00";
        gsap.to(o, { n: target, duration: 1.2, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(o.n)).padStart(2, "0"); }, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="studio-map" className="section mp">
      <div className="wrap">
        <p className="eyebrow" data-reveal>Where we work</p>
        <h2 className="h2" data-words>Five cities. One studio.</h2>
        <div className="mp__grid">
          <div className="mp__map"><PakistanMap /></div>
          <div className="mp__list">
            <ul>
              {FACTS.map((f) => (
                <li key={f.l} className="mp__row">
                  <span className="mp__v">{f.v}</span>
                  <span className="mp__l">{f.l}</span>
                  <span className="mp__d">{f.d}</span>
                </li>
              ))}
            </ul>
            <Link href="/studio" className="link-arrow" data-reveal>About the studio <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
