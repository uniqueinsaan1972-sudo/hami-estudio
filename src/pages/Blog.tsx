import { useRef } from "react";
import { Link } from "../lib/router";
import { Picture } from "../components/Picture";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { Backdrop } from "../components/Backdrop";
import { Arrow } from "../components/Hero";
import { useReveals } from "../lib/hooks";
import { articles } from "../data/articles";

const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Blog() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  const sorted = [...articles].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <main ref={ref} className="page-top">
      <section className="section has-bd">
        <Backdrop variant="corner" tone="dark" />
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />
          <p className="eyebrow">Blog</p>
          <h1 className="h1" data-words>Architecture &amp; interior design, explained.</h1>
          <p className="lead" data-reveal>Practical answers to the questions clients ask us, written by the HAMI ESTUDIO team.</p>
          <div className="cards3 blog-grid">
            {sorted.map((a, i) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="scard" data-reveal>
                <div className="scard__img imgrev"><Picture image={a.image} variant={i} sizes="(min-width: 900px) 30vw, 100vw" /></div>
                <p className="blog-meta">{a.category} · {fmt(a.published)} · {a.readMinutes} min read</p>
                <h2 className="h3">{a.title}</h2>
                <p>{a.description}</p>
                <span className="link-arrow">Read article <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
