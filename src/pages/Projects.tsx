import { useRef } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Arrow } from "../components/Hero";
import { useReveals } from "../lib/hooks";
import { useSeo } from "../lib/seo";
import { projects } from "../data/projects";

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  useSeo("Projects", "Architecture and interior design projects by HAMI ESTUDIO in Lahore, Islamabad and Gujrat.");
  return (
    <main ref={ref} className="page-top">
      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Projects</p>
          <h1 className="h1" data-words>Portfolio.</h1>
          {projects.some((p) => p.demo) && <p className="muted" style={{ marginTop: 16 }}>Illustrative demonstration projects with concept artwork. They are not completed client work.</p>}
          {projects.length === 0 ? (
            <div className="empty empty--light" data-reveal>
              <h2>Projects are being prepared for publication.</h2>
              <p>We only publish verified work with original imagery. Please get in touch to discuss your project and see relevant examples.</p>
              <Link href="/contact" className="btn btn--dark">START A PROJECT <Arrow /></Link>
            </div>
          ) : (
            <div className="pgrid">
              {projects.map((p, i) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="pcard2" data-reveal>
                  <div className="pcard2__img imgrev"><Picture image={p.cover} variant={i} sizes="(min-width: 900px) 33vw, 100vw" /></div>
                  <span className="eyebrow">{p.category}</span>
                  <h2>{p.name}</h2>
                  <p>{p.location}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
