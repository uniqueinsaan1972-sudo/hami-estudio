import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Arrow } from "../components/Hero";
import { Typewriter } from "../components/Typewriter";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion, useReveals } from "../lib/hooks";
import { projects } from "../data/projects";

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const shown = projects.filter((p) => cat === "All" || p.category === cat);
  // two identical sets side by side: the track slides by exactly one set, so the loop never jumps
  const loop = [...projects, ...projects];

  useReveals(ref, [cat]);

  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".pj-track", { opacity: 0, duration: 1.4, ease: "power2.out" });
      gsap.from(".pj-word span", { yPercent: 110, opacity: 0, duration: 1, stagger: 0.04, ease: "power4.out", delay: 0.2 });
      gsap.from(".pj-tag, .pj-sub", { opacity: 0, y: 14, duration: 0.8, delay: 0.6, stagger: 0.1 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={ref}>
      <section className="pj-hero" aria-labelledby="pj-title">
        <div className="pj-tilt" aria-hidden="true">
          <div className="pj-track">
            {loop.map((p, i) => (
              <div key={`${p.slug}-${i}`} className="pj-card0">
                <Picture image={p.cover} variant={i} sizes="(min-width: 900px) 26vw, 50vw" priority={i < 4} />
              </div>
            ))}
          </div>
        </div>
        <div className="pj-shade" aria-hidden="true" />
        <div className="pj-center">
          <span className="pj-tag pill-tag">Portfolio · {projects.length} projects</span>
          <h1 id="pj-title" className="pj-word" aria-label="Projects">
            {"PROJECTS".split("").map((ch, i) => <span key={i} aria-hidden="true">{ch}</span>)}
          </h1>
          <p className="pj-sub">Homes, workplaces and public spaces, designed across Pakistan.</p>
        </div>
        <span className="pj-scroll" aria-hidden="true">Scroll</span>
      </section>

      <section className="section pj-list">
        <div className="wrap">
          <div className="pj-filters" role="tablist" aria-label="Filter projects">
            {cats.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={`pill-tag pj-f${cat === c ? " is-on" : ""}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          {projects.some((p) => p.demo) && <p className="muted pj-note">Illustrative demonstration projects with concept artwork. They are not completed client work.</p>}

          {shown.length === 0 ? (
            <div className="empty empty--light" data-reveal>
              <h2>Projects are being prepared for publication.</h2>
              <p>We only publish verified work with original imagery. Please get in touch to discuss your project and see relevant examples.</p>
              <Link href="/contact" className="btn btn--dark">START A PROJECT <Arrow /></Link>
            </div>
          ) : (
            <div className="pj-grid" key={cat}>
              {shown.map((p, i) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="pj-item">
                  <div className="pj-item__img imgrev">
                    <Picture image={p.cover} variant={i} sizes="(min-width: 900px) 46vw, 40vw" />
                    <span className="cap"><Typewriter text={p.name} /></span>
                  </div>
                  <div className="pj-item__meta">
                    <span className="pj-item__n">{String(i + 1).padStart(2, "0")}</span>
                    <div className="pj-item__txt" data-reveal>
                      <span className="pill-tag">{p.category}</span>
                      <h2>{p.name}</h2>
                      <p className="pj-item__loc">{p.location}</p>
                      <p className="pj-item__d">{p.description}</p>
                      <span className="pj-item__more" aria-hidden="true">Learn More <Arrow /></span>
                    </div>
                    <span className="pj-item__go" aria-hidden="true"><Arrow /></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
