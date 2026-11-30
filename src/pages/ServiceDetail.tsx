import { useRef } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ShareBar } from "../components/ShareBar";
import { ProcessSection } from "../components/ProcessSection";
import { Arrow } from "../components/Hero";
import { useReveals } from "../lib/hooks";
import { getService, services } from "../data/services";
import { projects } from "../data/projects";
import NotFound from "./NotFound";

export default function ServiceDetail({ slug }: { slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const s = getService(slug);
  useReveals(ref, [slug]);
  if (!s) return <NotFound />;
  const idx = services.indexOf(s);
  const related = projects.filter((p) => p.services?.includes(s.slug));

  return (
    <main ref={ref}>
      <section className="shero">
        <Picture image={s.image} variant={idx} priority sizes="100vw" className="shero__img" />
        <div className="shero__shade" />
        <div className="wrap shero__in">
          <p className="eyebrow eyebrow--light">Service</p>
          <h1 className="h1">{s.title}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: s.title }]} />
        </div>
        <div className="wrap two">
          <p className="lead" data-reveal>{s.intro}</p>
          <div>
            <h2 className="h3" data-reveal>Design approach</h2>
            <ol className="approach">
              {s.approach.map((a, i) => (
                <li key={a.title} data-reveal>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{a.title}</h3>
                    <p>{a.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <h2 className="h2" data-words>Relevant projects</h2>
          {related.length > 0 ? (
            <div className="cards3">
              {related.map((p, i) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="scard" data-reveal>
                  <div className="scard__img imgrev"><Picture image={p.cover} variant={i} sizes="(min-width: 900px) 30vw, 100vw" /></div>
                  <h3>{p.name}</h3>
                  <p>{p.location}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="muted" data-reveal>Project case studies for this service will be published here soon.</p>
          )}
        </div>
      </section>

      <ProcessSection />

      <section className="section cta">
        <div className="wrap cta__in">
          <h2 className="h1">Discuss your {s.title.toLowerCase()} project.</h2>
          <Link href="/contact" className="btn btn--light">DISCUSS YOUR DESIGN <Arrow /></Link>
          <ShareBar path={`/services/${s.slug}`} title={`${s.title} — HAMI ESTUDIO`} image={`/og/service-${s.slug}.jpg`} />
        </div>
      </section>
    </main>
  );
}
