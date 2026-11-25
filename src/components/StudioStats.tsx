import { useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/hooks";
import { Tower, TOWER } from "./StudioTower";

export interface Stat { v: string; l: string; d: string }

/**
 * Studio facts as a building: the tower assembles floor by floor on scroll, the floor that matches the
 * stat in view lights up, and the numbers count up. First stat = top floor.
 */
export function StudioStats({ stats }: { stats: Stat[] }) {
  const root = useRef<HTMLElement>(null);
  const n = Math.min(stats.length, TOWER.floors);
  const [active, setActive] = useState(n - 1);
  const [reached, setReached] = useState(prefersReducedMotion() ? n - 1 : -1);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const mobile = window.matchMedia("(max-width: 899px)").matches;
    const line = mobile ? "74%" : "55%";
    const ctx = gsap.context(() => {
      const floors = gsap.utils.toArray<SVGGElement>(".sx__fl");
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 20%", scrub: 0.6 } });
      tl.fromTo(".sx__guide", { opacity: 0 }, { opacity: 1, duration: 1 }, 0);
      floors.forEach((f, i) => tl.fromTo(f, { y: -(70 + i * 40), opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out", duration: 1 }, i * 0.45));
      tl.fromTo(".sx__roof", { y: -130, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out", duration: 1 }, floors.length * 0.45);

      gsap.utils.toArray<HTMLElement>(".sx__item").forEach((el, j) => {
        ScrollTrigger.create({ trigger: el, start: `top ${line}`, end: `bottom ${line}`, onToggle: (s) => { if (s.isActive) setActive(n - 1 - j); },
          onEnter: () => setReached((r) => Math.max(r, j)), onLeaveBack: () => setReached((r) => Math.min(r, j - 1)) });
        const num = el.querySelector<HTMLElement>(".sx__v");
        if (!num) return;
        const target = parseInt(stats[j].v, 10);
        if (Number.isNaN(target)) return;
        const o = { n: 0 };
        num.textContent = "00";
        ScrollTrigger.create({
          trigger: el, start: "top 88%", once: true,
          onEnter: () => gsap.to(o, { n: target, duration: 1.4, ease: "power2.out", onUpdate: () => { num.textContent = String(Math.round(o.n)).padStart(2, "0"); } }),
        });
      });
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} id="studio-stats" className="section sx">
      <div className="wrap">
        <p className="eyebrow">Studio at a glance</p>
        <div className="sx__grid">
          <div className="sx__tower"><Tower active={active} litFrom={n - 1 - reached} /></div>
          <ol className="sx__list">
            {stats.slice(0, n).map((s, j) => (
              <li key={s.l} className={`sx__item${active === n - 1 - j ? " is-on" : ""}`} onClick={() => setActive(n - 1 - j)}>
                <span className="sx__lvl">LEVEL {String(n - j).padStart(2, "0")}</span>
                <span className="sx__v">{s.v}</span>
                <span className="sx__l">{s.l}</span>
                <span className="sx__d">{s.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
