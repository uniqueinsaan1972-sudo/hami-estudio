import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

const WORD = "HAMI ESTUDIO".split("");

interface Props {
  onLift: () => void;
  onDone: () => void;
}

/** Scene 1: brand introduction. Lifts away to reveal the hero (scenes 2–4 live in Hero). */
export function Intro({ onLift, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tlRef.current = tl;
      tl.from(".intro__ch", {
        yPercent: 115,
        opacity: 0,
        filter: "blur(10px)",
        rotateX: -55,
        transformOrigin: "50% 100%",
        stagger: 0.035,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(".intro__tag", { opacity: 0, y: 10, letterSpacing: "0.5em", duration: 0.7, ease: "power2.out" }, "-=0.5")
        .fromTo(".intro__sweep", { xPercent: -130 }, { xPercent: 130, duration: 1, ease: "power2.inOut" }, 0.35)
        .add(onLift, "+=0.05")
        .to(root.current, { yPercent: -100, duration: 0.85, ease: "power3.inOut" }, "<")
        .add(onDone);
    }, root);
    return () => {
      document.documentElement.style.overflow = "";
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={root} className="intro" role="status" aria-label="HAMI ESTUDIO — Timeless by design">
      <div className="intro__texture" aria-hidden="true" />
      <div className="intro__inner">
        <div className="intro__word" aria-hidden="true">
          {WORD.map((c, i) =>
            c === " " ? (
              <span key={i} className="intro__space" />
            ) : (
              <span key={i} className="intro__mask">
                <span className="intro__ch">{c}</span>
              </span>
            )
          )}
          <span className="intro__sweep" />
        </div>
        <p className="intro__tag">TIMELESS BY DESIGN</p>
      </div>
      <button className="intro__skip" onClick={() => tlRef.current?.timeScale(8)}>
        Skip intro
      </button>
    </div>
  );
}
