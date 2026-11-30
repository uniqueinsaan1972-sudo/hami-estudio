import { Backdrop } from "./Backdrop";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/hooks";
import { PROCESS } from "../data/site";

export function ProcessSection({ id }: { id?: string }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      root.current?.style.setProperty("--p", "1");
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline__fill",
        { "--p": 0 },
        { "--p": 1, ease: "none", scrollTrigger: { trigger: ".process__grid", start: "top 75%", end: "bottom 65%", scrub: true } }
      );
      gsap.from(".pcard", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ".process__grid", start: "top 85%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id={id} className="section process has-bd">
      <Backdrop variant="glass" tone="light" />
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Design Process
        </p>
        <h2 className="h2" data-reveal>
          From first conversation to handover.
        </h2>
        <div className="process__grid">
          <div className="timeline" aria-hidden="true">
            <div className="timeline__fill" />
          </div>
          {PROCESS.map((s) => (
            <article key={s.n} className="pcard">
              <span className="pcard__n">{s.n}</span>
              <h3>{s.title.toUpperCase()}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
