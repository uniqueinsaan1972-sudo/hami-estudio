import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { LogoMark } from "./LogoMark";
import "./HamiEstudioIntro.css";

interface Props { onLift?: () => void; onDone?: () => void }
const WORD = Array.from("HAMI ESTUDIO");

export default function HamiEstudioIntro({ onLift, onDone }: Props) {
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const lift = useRef(onLift), done = useRef(onDone);
  lift.current = onLift; done.current = onDone;

  useLayoutEffect(() => {
    if (!show || !root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lift.current?.(); setShow(false); done.current?.(); return;
    }
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => { document.documentElement.style.overflow = prev; setShow(false); done.current?.(); } });
      tlRef.current = tl;
      tl.fromTo(".hi-glow", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.4, ease: "power2.out" }, 0)
        .fromTo(".hi-front", { opacity: 0, rotateY: -55, rotateX: 10, scale: 0.88, z: -140 }, { opacity: 1, rotateY: 0, rotateX: 0, scale: 1, z: 0, duration: 1.5, ease: "power3.out" }, 0.2)
        .fromTo(".hi-depth", { opacity: 0, x: 0, y: 0 }, { opacity: 0.2, x: 12, y: 9, duration: 0.8, ease: "power2.out" }, 0.4)
        .to(".hi-depth", { opacity: 0, x: 0, y: 0, duration: 0.7, ease: "power2.inOut" }, 1.2)
        .fromTo(".hi-ch", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.04, duration: 0.7, ease: "power3.out" }, 1.1)
        .fromTo(".hi-tag", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 1.7)
        .add(() => lift.current?.(), "+=0.7")
        .to(".hi-stage", { opacity: 0, y: -30, duration: 0.6, ease: "power2.in" }, "<")
        .to(root.current, { yPercent: -100, duration: 0.8, ease: "power3.inOut" }, "<0.25");
    }, root);
    return () => { document.documentElement.style.overflow = prev; ctx.revert(); };
  }, [show]);

  if (!show) return null;
  return (
    <div ref={root} className="hami-intro" role="status" aria-label="HAMI ESTUDIO, timeless by design">
      <div className="hi-glow" aria-hidden="true" />
      <div className="hi-stage">
        <div className="hi-3d" aria-hidden="true">
          <LogoMark className="hi-mark hi-depth" />
          <LogoMark className="hi-mark hi-front" />
        </div>
        <p className="hi-word" aria-hidden="true">
          {WORD.map((c, i) => (c === " " ? <span key={i} className="hi-sp" /> : <span key={i} className="hi-mask"><span className="hi-ch">{c}</span></span>))}
        </p>
        <p className="hi-tag">TIMELESS BY DESIGN</p>
      </div>
      <button className="hi-skip" onClick={() => tlRef.current?.timeScale(7)}>Skip intro</button>
    </div>
  );
}
