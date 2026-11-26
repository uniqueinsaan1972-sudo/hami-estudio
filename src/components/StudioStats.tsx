import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/hooks";
import { Tower, TOWER } from "./StudioTower";

export interface Stat { v: string; l: string; d: string }

const STAGES = ["Foundation", "Second floor", "Third floor", "Complete"];
const LIGHT = "#f6d596";

/**
 * Studio at a glance, as one connected scroll story. A pinned stage holds the building (left) and the editorial
 * text (right). Scroll drives a single scrubbed timeline: the building rises floor by floor, each floor's windows
 * switch on, the camera drifts, and the text panels hand over (old exits up, new enters from the right).
 */
export function StudioStats({ stats }: { stats: Stat[] }) {
  const root = useRef<HTMLElement>(null);
  const n = Math.min(stats.length, TOWER.floors);
  const still = prefersReducedMotion();

  useLayoutEffect(() => {
    if (still || !root.current) return;
    const mobile = window.matchMedia("(max-width: 899px)").matches;
    const ctx = gsap.context(() => {
      const floors = gsap.utils.toArray<SVGGElement>(".sx__fl");
      const panels = gsap.utils.toArray<HTMLElement>(".sx__panel");
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 } });
      gsap.set(".sx__cam", { transformPerspective: 900 });
      gsap.set(panels, { opacity: 0, x: mobile ? 36 : 70 });
      tl.fromTo(".sx__guide", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0);
      tl.fromTo(".sx__cam", { scale: 0.9, rotateY: -9, y: 24 }, { scale: 1.06, rotateY: 9, y: -8, duration: n + 0.4 }, 0);
      tl.fromTo(".sx__bar i", { scaleY: 0 }, { scaleY: 1, duration: n + 0.4 }, 0);
      floors.forEach((f, k) => {
        tl.fromTo(f, { opacity: 0, y: -70 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, k);
        const wins = f.querySelectorAll(".sx__win");
        tl.fromTo(wins, { fill: "#6f6b63", opacity: 0.22 }, { fill: LIGHT, opacity: 0.92, stagger: 0.03, duration: 0.2 }, k + 0.35);
      });
      tl.fromTo(".sx__roof", { opacity: 0, y: -110 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, n - 1 + 0.25);
      panels.forEach((p, k) => {
        tl.fromTo(p, { opacity: 0, x: mobile ? 36 : 70 }, { opacity: 1, x: 0, ease: "power3.out", duration: 0.35 }, k + 0.05);
        const num = p.querySelector<HTMLElement>(".sx__v");
        const target = parseInt(stats[k].v, 10);
        if (num && !Number.isNaN(target)) {
          const o = { n: 0 };
          num.textContent = "00";
          tl.to(o, { n: target, duration: 0.5, onUpdate: () => { num.textContent = String(Math.round(o.n)).padStart(2, "0"); } }, k + 0.05);
        }
        if (k < n - 1) tl.to(p, { opacity: 0, y: -50, ease: "power2.in", duration: 0.25 }, k + 0.78);
      });
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={root} id="studio-stats" className={`sx${still ? " sx--static" : ""}`}>
      <div className="sx__pin">
        <div className="wrap sx__inner">
          <p className="eyebrow sx__eb">Studio at a glance</p>
          <div className="sx__cam"><Tower /></div>
          <div className="sx__panels">
            <span className="sx__bar" aria-hidden="true"><i /></span>
            <ol className="sx__stack">
              {stats.slice(0, n).map((s, k) => (
                <li key={s.l} className="sx__panel">
                  <span className="sx__stage"><b>{String(k + 1).padStart(2, "0")}</b> {STAGES[k]}</span>
                  <span className="sx__v">{s.v}</span>
                  <span className="sx__l">{s.l}</span>
                  <span className="sx__d">{s.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
