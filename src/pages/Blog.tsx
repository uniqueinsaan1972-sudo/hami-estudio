import { useRef } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { Arrow } from "../components/Hero";
import { useReveals } from "../lib/hooks";
import { articles } from "../data/articles";
import { formatDate } from "../lib/format";

const HERO = { src: "/images/luxury-villa-render.jpg", alt: "", width: 1600, height: 1066 };

export default function Blog() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  const sorted = [...articles].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <main ref={ref} className="journal">
      <section className="jhero">
        <div className="jhero__bg" aria-hidden="true">
          <Picture image={HERO} priority sizes="(min-width: 900px) 60vw, 100vw" />
        </div>
        <div className="wrap jhero__in">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Journal" }]} />
          <p className="eyebrow">Journal</p>
          <h1 className="h1">Spaces shaped<br />with purpose<span className="dot">.</span></h1>
          <p className="lead">Ideas, perspectives and practical insights on architecture and interior design.</p>
        </div>
      </section>

      <section className="section jlist">
        <div className="wrap jgrid">
          {sorted.map((a, i) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="jcard" data-reveal>
              <div className="jcard__img"><Picture image={a.image} variant={i} sizes="(min-width: 900px) 30vw, 100vw" /></div>
              <div className="jcard__row">
                <div>
                  <h2 className="jcard__t">{a.title}</h2>
                  <p className="jmeta"><time dateTime={a.published}>{formatDate(a.published)}</time> • {a.category}</p>
                  <p className="jcard__d">{a.description}</p>
                </div>
                <span className="jcard__a" aria-hidden="true"><Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
