import { useRef } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ShareBar } from "../components/ShareBar";
import { ProjectViewer } from "../components/ProjectViewer";
import { Arrow } from "../components/Hero";
import { useReveals } from "../lib/hooks";
import { getProject } from "../data/projects";
import NotFound from "./NotFound";

export default function ProjectDetail({ slug }: { slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const p = getProject(slug);
  useReveals(ref, [slug]);
  if (!p) return <NotFound />;

  return (
    <main ref={ref}>
      <section className="shero">
        <Picture image={p.cover} priority sizes="100vw" className="shero__img" />
        <div className="shero__shade" />
        <div className="wrap shero__in">
          <p className="eyebrow eyebrow--light">{p.category}</p>
          <h1 className="h1">{p.name}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Projects", href: "/projects" }, { name: p.name }]} />
        </div>
        <div className="wrap two">
          <dl className="facts" data-reveal>
            <div><dt>Location</dt><dd>{p.location}</dd></div>
            <div><dt>Category</dt><dd>{p.category}</dd></div>
            {p.demo && <div><dt>Status</dt><dd>Illustrative demo project</dd></div>}
            {p.area && <div><dt>Area</dt><dd>{p.area}</dd></div>}
          </dl>
          <div>
            <p className="lead" data-reveal>{p.description}</p>
            {p.concept && (
              <>
                <h2 className="h3" data-reveal>Design concept</h2>
                <p data-reveal>{p.concept}</p>
              </>
            )}
          </div>
        </div>
      </section>
      <section className="section section--sand">
        <div className="wrap">
          <ProjectViewer project={p} />
        </div>
      </section>
      <section className="section cta">
        <div className="wrap cta__in">
          <h2 className="h1">Planning something similar?</h2>
          <Link href="/contact" className="btn btn--light">START YOUR PROJECT <Arrow /></Link>
          <ShareBar path={`/projects/${p.slug}`} title={`${p.name} — HAMI ESTUDIO`} image={`/og/project-${p.slug}.jpg`} />
        </div>
      </section>
    </main>
  );
}
