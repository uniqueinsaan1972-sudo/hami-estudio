import { lazy, Suspense, useRef } from "react";
import { Hero, Arrow } from "../components/Hero";
import { Coverflow } from "../components/Coverflow";
import { HERO } from "../data/hero";
import { StudioStats } from "../components/StudioStats";
import { ServiceShowcase } from "../components/ServiceShowcase";
import { ProcessSection } from "../components/ProcessSection";
import { Picture } from "../components/Picture";
import { Link } from "../lib/router";
import { useReveals } from "../lib/hooks";
import { useSeo } from "../lib/seo";
import { services } from "../data/services";
import { projects } from "../data/projects";
import { SITE, TESTIMONIALS } from "../data/site";

const PerspectiveTunnelHero = lazy(() => import("@/components/ui/perspective-tunnel-hero"));

const STATS = [
  { v: String(SITE.locations.length).padStart(2, "0"), l: "Cities served", d: "Studio service areas" },
  { v: "02", l: "Founders", d: "Hammad Mir & Mahin Ali Mir" },
  { v: String(services.length).padStart(2, "0"), l: "Design disciplines", d: "Architecture to visualization" },
  { v: "04", l: "Stage design process", d: "Discovery to delivery" },
];

export default function Home({ ready, fast }: { ready: boolean; fast: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  useSeo(
    "Architecture & Interior Design in Lahore, Islamabad & Gujrat",
    "HAMI ESTUDIO creates thoughtful, timeless architecture and interior design for homes and commercial spaces across Lahore, Islamabad and Gujrat."
  );
  const gallery = [
    ...projects.map((p) => ({ src: p.cover!.src, title: p.name, href: `/projects/${p.slug}`, width: p.cover!.width, height: p.cover!.height })),
    ...HERO.map((h, i) => ({ src: h.src, title: `Studio imagery 0${i + 1}`, width: h.width, height: h.height })),
  ];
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
          <figure className="intro-sec__art imgrev" data-parallax>
            <Picture image={{ src: "/images/studio-city.jpg", alt: "3D architectural model of a dense city with a central tower", width: 1200, height: 2007 }} sizes="(min-width: 900px) 55vw, 100vw" />
          </figure>
          <div className="intro-sec__txt">
            <p className="eyebrow" data-reveal>The Studio</p>
            <h2 className="h1" data-words>ARCHITECTURE WITH PURPOSE.</h2>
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

      <StudioStats stats={STATS} />

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow" data-reveal>Featured Services</p>
              <h2 className="h2" data-words>Design across every scale.</h2>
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

      <Suspense fallback={<div style={{ minHeight: "100svh" }} />}>
        <PerspectiveTunnelHero items={gallery} />
      </Suspense>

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
          <h2 className="h1" data-words>LET'S CREATE SOMETHING TIMELESS.</h2>
          <p data-reveal>Have a project in mind? Let's discuss how we can bring your vision to life.</p>
          <Link href="/contact" className="btn btn--light" data-reveal>
            START YOUR PROJECT <Arrow />
          </Link>
        </div>
      </section>
    </main>
  );
}
