import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

/**
 * Smooth scrolling + scroll-velocity feel.
 *  - Desktop (mouse): Lenis inertia scrolling. Touch devices keep native momentum scrolling.
 *  - Sets --sv (signed) and --sa (absolute) CSS variables from scroll speed; CSS uses them for a light skew
 *    and (desktop only) a brief motion blur on images while scrolling fast.
 */
export function initSmoothScroll(): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;

  let lenis: Lenis | null = null;
  if (fine) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
  }

  let last = window.scrollY;
  let cur = 0;
  let moving = false;
  const tick = (time: number) => {
    lenis?.raf(time * 1000);
    const y = lenis ? lenis.scroll : window.scrollY;
    const target = Math.max(-1, Math.min(1, (y - last) / 55));
    last = y;
    cur += (target - cur) * 0.12;
    if (Math.abs(cur) < 0.002) {
      if (cur !== 0) { cur = 0; root.style.setProperty("--sv", "0"); root.style.setProperty("--sa", "0"); }
      if (moving) { moving = false; root.classList.remove("is-moving"); }
      return;
    }
    root.style.setProperty("--sv", cur.toFixed(3));
    root.style.setProperty("--sa", Math.abs(cur).toFixed(3));
    const m = Math.abs(cur) > 0.22;
    if (m !== moving) { moving = m; root.classList.toggle("is-moving", m); }
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    root.classList.remove("is-moving");
    root.style.removeProperty("--sv");
    root.style.removeProperty("--sa");
  };
}
