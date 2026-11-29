import { useRef } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Arrow } from "../components/Hero";
import { Typewriter } from "../components/Typewriter";
import { useReveals } from "../lib/hooks";
import { useSeo } from "../lib/seo";
import { services } from "../data/services";

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  useSeo("Services", "Architectural design, interior design, residential, commercial, landscape and 3D visualization by HAMI ESTUDIO.");
  return (
    <main ref={ref} className="page-top">
      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1 className="h1" data-words>What we design.</h1>
          <div className="rows">
            {services.map((s, i) => (
              <article key={s.slug} className={`row${i % 2 ? " row--rev" : ""}`}>
                <span className="row__n" aria-hidden="true">0{i + 1}</span>
                <Link href={`/services/${s.slug}`} className="row__img imgrev" aria-label={s.title}>
                  <Picture image={s.image} variant={i} sizes="(min-width: 900px) 50vw, 100vw" />
                  <span className="cap"><Typewriter text={s.title} /></span>
                </Link>
                <div className="row__txt">
                  <span className="eyebrow">0{i + 1} · {s.category}</span>
                  <h2 className="h2">{s.title}</h2>
                  <p>{s.short}</p>
                  <Link href={`/services/${s.slug}`} className="btn btn--dark">
                    LEARN MORE <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
