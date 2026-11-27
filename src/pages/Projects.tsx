import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Arrow } from "../components/Hero";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion, useReveals } from "../lib/hooks";
import { useSeo } from "../lib/seo";
import { projects } from "../data/projects";

/** Tilt, offset and size for each card in the hero strip (the "scattered gallery" look). */
const STRIP = [
  { r: -6, y: 60, w: 0.85 },
  { r: 3, y: -20, w: 1 },
  { r: -3, y: 40, w: 1.1 },
  { r: 5, y: -36, w: 0.95 },
  { r: -5, y: 56, w: 0.88 },
  { r: 2, y: 0, w: 1.02 },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const shown = projects.filter((p) => cat === "All" || p.category === cat);
  // two identical sets side by side: the track slides by exactly one set, so the loop never jumps
  const loop = [...projects, ...projects];

  useReveals(ref, [cat]);
  useSeo("Projects", "Architecture and interior design projects by HAMI ESTUDIO in Lahore, Islamabad, Gujrat, Murree and Karachi.");

  useLayoutEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const reduce = prefersReducedMotion();
      if (!reduce) {
        gsap.set(".pj-tilt", { rotationX: 8, rotationY: 16, rotationZ: -3, scale: 1.1, transformPerspective: 1400 });
        gsap.from(".pj-tilt", { opacity: 0, x: 120, duration: 1.6, ease: "power3.out" });
        gsap.from(".pj-word span", { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.05, ease: "power4.out", delay: 0.25 });
        gsap.from(".pj-tag, .pj-sub", { opacity: 0, y: 14, duration: 0.8, delay: 0.7, stagger: 0.1 });
        gsap.fromTo(".pj-line path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, delay: 0.9, ease: "power2.inOut" });
        gsap.to(".pj-tilt", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".pj-hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".pj-word", { yPercent: 30, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".pj-hero", start: "top top", end: "bottom top", scrub: true } });
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (fine) {
          const ry = gsap.quickTo(".pj-tilt", "rotationY", { duration: 1.2, ease: "power3.out" });
          const rx = gsap.quickTo(".pj-tilt", "rotationX", { duration: 1.2, ease: "power3.out" });
          const wx = gsap.quickTo(".pj-word", "x", { duration: 1.2, ease: "power3.out" });
          const onMove = (e: MouseEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            ry(16 + nx * 10); rx(8 - ny * 8); wx(nx * -24);
          };
          window.addEventListener("mousemove", onMove);
          return () => window.removeEventListener("mousemove", onMove);
        }
      } else {
        gsap.set(".pj-line path", { strokeDashoffset: 0 });
      }
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={ref}>
      <section className="pj-hero" aria-labelledby="pj-title">
        <div className="pj-tilt" aria-hidden="true">
          <div className="pj-track">
            {loop.map((p, i) => {
              const k = STRIP[(i % projects.length) % STRIP.length];
              return (
                <div key={`${p.slug}-${i}`} className="pj-card0" style={{ ["--r" as string]: `${k.r}deg`, ["--y" as string]: `${k.y}px`, ["--w" as string]: k.w }}>
                  <Picture image={p.cover} variant={i} sizes="(min-width: 900px) 26vw, 50vw" priority={i < 4} />
                </div>
              );
            })}
          </div>
        </div>
        <div className="pj-shade" aria-hidden="true" />
        <div className="pj-center">
          <span className="pj-tag pill-tag">Portfolio · {projects.length} projects</span>
          <h1 id="pj-title" className="pj-word" aria-label="Projects">
            {"PROJECTS".split("").map((ch, i) => <span key={i} aria-hidden="true">{ch}</span>)}
          </h1>
          <svg className="pj-line" viewBox="0 0 800 26" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 14 C 120 4, 220 22, 360 12 S 600 4, 700 14 S 780 12, 796 10" pathLength={1} />
          </svg>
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
                <Link key={p.slug} href={`/projects/${p.slug}`} className="pj-item" data-depth style={{ ["--tilt" as string]: `${i % 2 ? 1.6 : -1.6}deg` }}>
                  <div className="pj-item__img"><Picture image={p.cover} variant={i} sizes="(min-width: 900px) 46vw, 100vw" /></div>
                  <div className="pj-item__meta">
                    <span className="pj-item__n">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <span className="pill-tag">{p.category}</span>
                      <h2>{p.name}</h2>
                      <p>{p.location}</p>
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
