import { useRef } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ShareBar } from "../components/ShareBar";
import { Arrow } from "../components/Hero";
import { useReveals } from "../lib/hooks";
import { SITE, waLink } from "../data/site";
import { getArea, areas } from "../data/areas";
import NotFound from "./NotFound";

export default function Area({ slug }: { slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const a = getArea(slug);
  useReveals(ref, [slug]);
  if (!a) return <NotFound />;
  const other = areas.find((x) => x.slug !== a.slug);

  return (
    <main ref={ref} className="page-top">
      <article className="section">
        <div className="wrap prose">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: a.h1 }]} />
          <p className="eyebrow">{a.city}, {SITE.country}</p>
          <h1 className="h1">{a.h1}</h1>
          <p className="lead prose__answer">{a.lead}</p>
          <figure className="prose__fig">
            <Picture image={a.image} priority sizes="(min-width: 900px) 760px, 100vw" />
          </figure>
          {a.sections.map((s) => (
            <section key={s.h}>
              <h2 className="h3">{s.h}</h2>
              {s.p.map((t, i) => <p key={i}>{t}</p>)}
            </section>
          ))}
          <section>
            <h2 className="h3">Areas we design in</h2>
            <ul className="prose__list">{a.areas.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
          <section>
            <h2 className="h3">Frequently asked questions</h2>
            {a.faqs.map((f) => (
              <div key={f.q} className="prose__faq"><h3>{f.q}</h3><p>{f.a}</p></div>
            ))}
          </section>
          <section lang="ur" dir="rtl" className="prose__urdu">
            <p>{a.urdu}</p>
          </section>
          <aside className="prose__related" aria-label="Related">
            <h2 className="h4">Keep reading</h2>
            <ul>
              {a.related.map((r) => <li key={r.href}><Link href={r.href} className="link-arrow">{r.label} <Arrow /></Link></li>)}
              {other && <li><Link href={`/${other.slug}`} className="link-arrow">{other.h1} <Arrow /></Link></li>}
            </ul>
          </aside>
          <div className="contact__btns">
            <Link href="/contact" className="btn btn--light">START YOUR PROJECT <Arrow /></Link>
            <a href={waLink(`Hello HAMI ESTUDIO, I am looking for an architect in ${a.city}.`)} className="btn btn--dark" target="_blank" rel="noopener noreferrer">CHAT ON WHATSAPP <Arrow /></a>
          </div>
          <ShareBar path={`/${a.slug}`} title={`${a.h1} | HAMI ESTUDIO`} image={`/og/area-${a.slug}.jpg`} />
        </div>
      </article>
    </main>
  );
}
