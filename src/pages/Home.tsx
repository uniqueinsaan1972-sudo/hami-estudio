import { useRef } from "react";
import { Hero, Arrow } from "../components/Hero";
import { Coverflow } from "../components/Coverflow";
import { StudioMap } from "../components/StudioMap";
import { ServiceShowcase } from "../components/ServiceShowcase";
import { ProcessSection } from "../components/ProcessSection";
import { Link } from "../lib/router";
import { useReveals } from "../lib/hooks";
import { useSeo } from "../lib/seo";
import { services } from "../data/services";
import { projects } from "../data/projects";
import { TESTIMONIALS } from "../data/site";

export default function Home({ ready, fast }: { ready: boolean; fast: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  useSeo(
    "Architecture & Interior Design in Lahore, Islamabad, Gujrat, Murree & Karachi",
    "HAMI ESTUDIO creates thoughtful, timeless architecture and interior design for homes and commercial spaces across Lahore, Islamabad, Gujrat, Murree and Karachi."
  );
  const featured = services.filter((s) => s.featured).slice(0, 3);
  const items = projects.slice(0, 6).map((p) => ({
    id: p.slug,
    title: p.name,
    location: p.location,
    category: p.category,
    href: `/projects/${p.slug}`,
    image: p.cover,
  }));

  return (
    <main ref={ref}>
      <Hero ready={ready} fast={fast} />

      <section id="studio-intro" className="section intro-sec">
        <div className="wrap intro-sec__grid" data-depth>
          <div>
            <p className="eyebrow" data-reveal>The Studio</p>
            <h2 className="h1" data-words>Architecture with purpose.</h2>
          </div>
          <div className="intro-sec__txt">
            <p className="intro-sec__tl" data-reveal>Timeless by design.</p>
            <p data-reveal>
              HAMI ESTUDIO is an architecture and interior design studio working across Pakistan. We design calm, resolved spaces shaped by site, climate and the way people actually live — spaces meant to feel as relevant in decades as they do today.
            </p>
            <Link href="/studio" className="link-arrow" data-reveal>
              About the studio <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <StudioMap />

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow" data-reveal>Featured Services</p>
              <h2 className="h2" data-words>Design across every scale.</h2>
              <p className="head__p" data-reveal>From first sketch to final handover, all under one studio.</p>
            </div>
            <Link href="/services" className="link-arrow" data-reveal>
              All services <Arrow />
            </Link>
          </div>
          <div data-reveal>
            <ServiceShowcase items={featured} />
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow" data-reveal>Featured Projects</p>
              <h2 className="h2" data-words>Selected work.</h2>
              <p className="head__p" data-reveal>Ideas and concepts from our studio.</p>
            </div>
            <Link href="/projects" className="link-arrow" data-reveal>
              View all projects <Arrow />
            </Link>
          </div>
          {items.length > 0 ? (
            <Coverflow items={items} />
          ) : (
            <div className="empty" data-reveal>
              <h3>Our portfolio is being prepared for publication.</h3>
              <p>Selected projects will appear here. In the meantime, we would be glad to talk about yours.</p>
              <Link href="/contact" className="btn btn--light">
                START A PROJECT <Arrow />
              </Link>
            </div>
          )}
        </div>
      </section>

      <ProcessSection />

      {TESTIMONIALS.length > 0 && (
        <section className="section">
          <div className="wrap">
            <p className="eyebrow" data-reveal>Testimonials</p>
            <div className="cards3">
              {TESTIMONIALS.map((t) => (
                <blockquote key={t.name} className="quote" data-reveal>
                  <p>“{t.quote}”</p>
                  <footer>
                    {t.name}
                    {t.detail ? ` — ${t.detail}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section cta">
        <div className="wrap cta__in" data-depth>
          <h2 className="h1" data-words>Let's create something timeless.</h2>
          <p data-reveal>Have a project in mind? Let's discuss how we can bring your vision to life.</p>
          <Link href="/contact" className="btn btn--light" data-reveal>
            START YOUR PROJECT <Arrow />
          </Link>
        </div>
      </section>
    </main>
  );
}
