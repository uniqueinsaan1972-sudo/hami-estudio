import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/hooks";

const POSTER = { src: "/hero/hero-poster.jpg", width: 720, height: 1366 };

/** Plays the background video only when it is sensible: no reduced motion, no data saver, not a slow connection. */
function canPlayVideo(): boolean {
  if (prefersReducedMotion()) return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (c?.saveData) return false;
  if (c?.effectiveType && /(^|-)2g$/.test(c.effectiveType)) return false;
  return true;
}

export function Hero({ ready, fast }: { ready: boolean; fast: boolean }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [src, setSrc] = useState("");
  const [playing, setPlaying] = useState(false);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const mobile = window.matchMedia("(max-width: 899px)").matches;
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      t.fromTo(".hx__media", { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.8, ease: "power2.out" }, 0)
        .from(".hx__ln > span", { yPercent: 118, rotate: 4, opacity: 0, stagger: 0.14, duration: 1.15, ease: "power4.out" }, 0.5)
        .from(".hx__desc", { y: 16, opacity: 0, duration: 0.8 }, 1.3)
        .from(".hx__scroll", { opacity: 0, duration: 0.8 }, 1.8);
      tl.current = t;
      gsap.to(".hx__content", { y: -60, opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "65% top", scrub: true } });
      if (!mobile) gsap.to(".hx__media", { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (ready) tl.current?.timeScale(fast ? 1.8 : 1).play();
  }, [ready, fast]);

  // Choose the right file for the screen and start loading shortly after first paint.
  useEffect(() => {
    if (!canPlayVideo()) return;
    const id = window.setTimeout(() => setSrc(window.matchMedia("(max-width: 899px)").matches ? "/hero/hero-m.mp4" : "/hero/hero-d.mp4"), 300);
    return () => clearTimeout(id);
  }, []);

  // Pause when the hero is off-screen (saves battery and CPU).
  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <section ref={root} className="hx" aria-label="Introduction">
      <div className="hx__media" aria-hidden="true">
        <img className="hx__poster" src={POSTER.src} width={POSTER.width} height={POSTER.height} alt="" fetchPriority="high" decoding="async" />
        {src && (
          <video
            ref={video}
            className={`hx__video${playing ? " is-playing" : ""}`}
            src={src}
            poster={POSTER.src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            onPlaying={() => setPlaying(true)}
          />
        )}
      </div>
      <div className="hx__shade" aria-hidden="true" />
      <div className="hx__content">
        <h1 className="hx__title" aria-label="Spaces Designed to Feel Timeless.">
          <span className="hx__ln" aria-hidden="true"><span>Spaces Designed</span></span>
          <span className="hx__ln" aria-hidden="true"><span>to Feel <em>Timeless.</em></span></span>
        </h1>
        <p className="hx__desc">We create thoughtful architectural spaces that inspire, function and endure.</p>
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
