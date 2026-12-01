import { useRef } from "react";
import { Hero, Arrow } from "../components/Hero";
import { Coverflow } from "../components/Coverflow";
import { StudioMap } from "../components/StudioMap";
import { ServiceShowcase } from "../components/ServiceShowcase";
import { ProcessSection } from "../components/ProcessSection";
import { Clients } from "../components/Clients";
import { Reviews } from "../components/Reviews";
import { Link } from "../lib/router";
import { useReveals } from "../lib/hooks";
import { services } from "../data/services";
import { projects } from "../data/projects";

export default function Home({ ready, fast }: { ready: boolean; fast: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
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

      <Clients />

      <Reviews />

      <section className="section" aria-labelledby="home-answers">
        <div className="wrap two">
          <div>
            <p className="eyebrow" data-reveal>Architecture in Pakistan</p>
            <h2 id="home-answers" className="h2" data-words>Residential, commercial and villa design.</h2>
          </div>
          <div className="prose-home">
            <p data-reveal>
              HAMI ESTUDIO is an architecture and interior design studio serving Lahore, Islamabad, Gujrat, Murree and Karachi. We design family homes and villas, workplaces and commercial buildings, and the interiors and landscapes that go with them.
            </p>
            <p data-reveal>
              Looking for <Link href="/architects-in-lahore">architects in Lahore</Link> or <Link href="/architects-in-gujrat">architects in Gujrat</Link>? New to working with an architect? Start with our short guides: <Link href="/blog/what-does-an-architecture-firm-do">what an architecture firm does</Link>, <Link href="/blog/how-to-choose-an-architect-in-pakistan">how to choose an architect</Link> and <Link href="/blog/architectural-design-cost-in-pakistan">what affects design fees</Link>.
            </p>
            <div className="contact__btns" data-reveal>
              <Link href="/projects" className="btn btn--dark">EXPLORE OUR PROJECTS <Arrow /></Link>
              <Link href="/contact" className="btn btn--light">CONTACT HAMI ESTUDIO <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
