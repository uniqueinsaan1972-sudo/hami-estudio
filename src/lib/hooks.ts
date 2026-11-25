import { useEffect, useLayoutEffect, useState, type RefObject } from "react";
import { gsap } from "./gsap";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => (typeof window !== "undefined" ? window.matchMedia(query).matches : false));
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

function splitWords(el: HTMLElement): HTMLElement[] {
  const text = (el.textContent ?? "").trim();
  el.setAttribute("aria-label", text);
  el.textContent = "";
  const inner: HTMLElement[] = [];
  text.split(/\s+/).forEach((word, i, all) => {
    const outer = document.createElement("span");
    outer.className = "w";
    outer.setAttribute("aria-hidden", "true");
    const span = document.createElement("span");
    span.textContent = word;
    outer.appendChild(span);
    el.appendChild(outer);
    if (i < all.length - 1) el.appendChild(document.createTextNode(" "));
    inner.push(span);
  });
  return inner;
}

/**
 * Scroll choreography for a page scope:
 *  [data-reveal]  fade + rise          [data-words]  staggered word reveal
 *  .imgrev        clip + blur-to-sharp + slow zoom   .shero__img  subtle parallax
 * Blur is only used during the short reveal, never as a permanent effect.
 */
export function useReveals(scope: RefObject<HTMLElement>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    if (!scope.current || prefersReducedMotion()) return;
    const mobile = window.matchMedia("(max-width: 899px)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.9,
          delay: Number(el.dataset.delay ?? 0),
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
        gsap.from(el, { rotateX: mobile ? 5 : 10, y: 44, scale: 0.96, opacity: 0, transformPerspective: 900, transformOrigin: "50% 100%", duration: 1.1, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((el) => {
        gsap.fromTo(el, { rotateX: mobile ? 3 : 7, y: mobile ? 28 : 64, scale: 0.97, transformPerspective: 1000, transformOrigin: "50% 100%" }, { rotateX: 0, y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 100%", end: "top 45%", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        const words = splitWords(el);
        gsap.from(words, {
          yPercent: 110,
          opacity: 0,
          duration: 0.9,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".imgrev").forEach((el) => {
        const media = el.querySelector<HTMLElement>("img, svg");
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 0% 0% 0%)", opacity: 0 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }
        );
        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.18, filter: `blur(${mobile ? 4 : 10}px)` },
            { scale: 1, filter: "blur(0px)", duration: 1.6, ease: "power2.out", onComplete: () => gsap.set(media, { clearProps: "transform,filter" }), scrollTrigger: { trigger: el, start: "top 92%", once: true } }
          );
        }
      });
      if (!mobile) {
        gsap.utils.toArray<HTMLElement>(".shero__img, .shero > picture, .shero > svg").forEach((el) => {
          gsap.to(el, { yPercent: 12, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true } });
        });
      }
    }, scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
