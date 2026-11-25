import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/hooks";
import { Link } from "../lib/router";
import { Picture } from "./Picture";
import { HERO } from "../data/hero";

const BRAND = Array.from("HAMI ESTUDIO");

export function Hero({ ready, fast }: { ready: boolean; fast: boolean }) {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [count, setCount] = useState(1);
  const [act, setAct] = useState(0);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const mobile = window.matchMedia("(max-width: 899px)").matches;
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      t.fromTo(".hx__media", { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 2, ease: "power2.out" }, 0)
        .from(".hx__label .rule", { scaleX: 0, duration: 0.8, ease: "power2.inOut" }, 0.5)
        .from(".hx__label > span:last-child", { opacity: 0, x: -12, duration: 0.7 }, 0.6)
        .from(".hx__bc", { yPercent: 110, opacity: 0, stagger: 0.035, duration: 0.8, ease: "power4.out" }, 0.75)
        .from(".hx__ln > span", { yPercent: 118, rotate: 5, opacity: 0, stagger: 0.14, duration: 1.2, ease: "power4.out" }, 1.0)
        .from(".hx__desc", { y: 18, opacity: 0, duration: 0.8 }, 1.7)
        .from(".hx__cta > *", { y: 16, opacity: 0, stagger: 0.1, duration: 0.7 }, 1.9)
        .from(".hx__scroll", { opacity: 0, duration: 0.8 }, 2.3);
      tl.current = t;
      gsap.to(".hx__content", { y: -70, opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "65% top", scrub: true } });
      if (!mobile) gsap.to(".hx__media", { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready) return;
    tl.current?.timeScale(fast ? 1.8 : 1).play();
    if (prefersReducedMotion()) return;
    const load = window.setTimeout(() => setCount(HERO.length), 2500);
    const id = window.setInterval(() => setAct((a) => (a + 1) % HERO.length), 7000);
    return () => { clearTimeout(load); clearInterval(id); };
  }, [ready, fast]);

  const current = act < count ? act : 0;
  return (
    <section ref={root} className="hx" aria-label="Introduction">
      <div className="hx__media" aria-hidden="true">
        {HERO.slice(0, count).map((im, i) => (
          <div key={im.src} className={`hx__slide${i === current ? " is-on" : ""}`} style={{ ["--pos" as string]: im.pos }}>
            <Picture image={{ ...im, alt: "" }} priority={i === 0} sizes="100vw" />
          </div>
        ))}
      </div>
      <div className="hx__shade" aria-hidden="true" />
      <div className="hx__content">
        <p className="hx__label"><span aria-hidden="true" className="rule" /><span>ARCHITECTURE • DESIGN • BUILD</span></p>
        <p className="hx__brand" aria-label="HAMI ESTUDIO">
          {BRAND.map((c, i) => (c === " " ? <span key={i} className="hx__bsp" aria-hidden="true" /> : <span key={i} className="hx__bm" aria-hidden="true"><span className="hx__bc">{c}</span></span>))}
        </p>
        <h1 className="hx__title" aria-label="Spaces Designed to Feel Timeless.">
          <span className="hx__ln" aria-hidden="true"><span>Spaces Designed</span></span>
          <span className="hx__ln" aria-hidden="true"><span>to Feel <em>Timeless.</em></span></span>
        </h1>
        <p className="hx__desc">We create thoughtful architectural spaces that inspire, function and endure.</p>
        <div className="hx__cta">
          <Link href="/projects" className="btn btn--light">EXPLORE PROJECTS <Arrow /></Link>
          <button type="button" className="hx__play" onClick={() => window.dispatchEvent(new Event("hami:replay-intro"))}>
            <span className="hx__play-ic" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M2 1.2v9.6L10.4 6z" /></svg></span>
            WATCH INTRO
          </button>
        </div>
      </div>
      <a href="#studio-intro" className="hx__scroll" aria-label="Scroll down"><span aria-hidden="true" className="hx__line2" /><span>SCROLL</span></a>
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
  );
}
