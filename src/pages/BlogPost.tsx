import { useRef } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ShareBar } from "../components/ShareBar";
import { Arrow } from "../components/Hero";
import { useReveals } from "../lib/hooks";
import { getArticle } from "../data/articles";
import NotFound from "./NotFound";

const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogPost({ slug }: { slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const a = getArticle(slug);
  useReveals(ref, [slug]);
  if (!a) return <NotFound />;

  return (
    <main ref={ref} className="page-top">
      <article className="section">
        <div className="wrap prose">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: a.title }]} />
          <p className="eyebrow">{a.category}</p>
          <h1 className="h1">{a.title}</h1>
          <p className="blog-meta">
            By HAMI ESTUDIO · Published <time dateTime={a.published}>{fmt(a.published)}</time>
            {a.updated !== a.published && <> · Updated <time dateTime={a.updated}>{fmt(a.updated)}</time></>} · {a.readMinutes} min read
          </p>
          <figure className="prose__fig">
            <Picture image={a.image} priority sizes="(min-width: 900px) 760px, 100vw" />
          </figure>
          <p className="lead prose__answer">{a.answer}</p>
          {a.sections.map((s) => (
            <section key={s.h}>
              <h2 className="h3">{s.h}</h2>
              {s.p.map((t, i) => <p key={i}>{t}</p>)}
              {s.list && <ul className="prose__list">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
          {a.faqs && a.faqs.length > 0 && (
            <section>
              <h2 className="h3">Common questions</h2>
              {a.faqs.map((f) => (
                <div key={f.q} className="prose__faq">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>
          )}
          <aside className="prose__related" aria-label="Related reading">
            <h2 className="h4">Keep reading</h2>
            <ul>
              {a.related.map((r) => (
                <li key={r.href}><Link href={r.href} className="link-arrow">{r.label} <Arrow /></Link></li>
              ))}
            </ul>
          </aside>
          <ShareBar path={`/blog/${a.slug}`} title={a.title} image={`/og/article-${a.slug}.jpg`} />
        </div>
      </article>
      <section className="section cta">
        <div className="wrap cta__in">
          <h2 className="h1">Discuss your design with us.</h2>
          <Link href="/contact" className="btn btn--light">DISCUSS YOUR DESIGN <Arrow /></Link>
        </div>
      </section>
    </main>
  );
}
