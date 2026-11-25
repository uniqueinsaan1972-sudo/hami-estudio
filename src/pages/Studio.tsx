import { useRef } from "react";
import { Link } from "../lib/router";
import { ProcessSection } from "../components/ProcessSection";
import { Arrow } from "../components/Hero";
import { Picture } from "../components/Picture";
import { projects } from "../data/projects";
import { useReveals } from "../lib/hooks";
import { useSeo } from "../lib/seo";

const TEAM = [
  { name: "HAMMAD MIR", role: "CEO & Founder", initials: "HM" },
  { name: "MAHIN ALI MIR", role: "Co-Founder", initials: "MM" },
  { name: "ANEEZA MIR", role: "Business Development Executive", initials: "AM" },
];

const VALUES = [
  { t: "Timeless over trendy", d: "We design for decades, not seasons." },
  { t: "Listen first", d: "The client, the site and the climate lead every decision." },
  { t: "Honest materials", d: "Natural, durable finishes that age well." },
  { t: "Built with care", d: "Resolved details and clear communication from concept to handover." },
];

const PILLARS = [
  { t: "Design philosophy", d: "Architecture should outlast fashion. We favour proportion, light and honest materials over ornament." },
  { t: "Creative approach", d: "Every project begins with listening — to the client, the site and the climate — before a line is drawn." },
  { t: "Thoughtful architecture", d: "We balance aesthetics, function and cost so spaces feel effortless to live and work in." },
];

export default function Studio() {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);
  useSeo("The Studio", "HAMI ESTUDIO — Timeless by Design. Meet the studio founded by Hammad Mir and Mahin Ali Mir.");
  return (
    <main ref={ref}>
      <section className="shero shero--short">
        <Picture image={projects[5]?.cover} variant={3} priority sizes="100vw" className="shero__img" />
        <div className="shero__shade" />
        <div className="wrap shero__in">
          <p className="eyebrow eyebrow--light">The Studio</p>
          <h1 className="h1">TIMELESS BY DESIGN.</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <p className="lead" data-reveal>
            HAMI ESTUDIO is an architecture and interior design studio working across Pakistan. We design calm, resolved spaces that feel as relevant in decades as they do today.
          </p>
          <div className="approach">
            {PILLARS.map((p, i) => (
              <div key={p.t} className="pill" data-reveal>
                <span>0{i + 1}</span>
                <div><h2 className="h4">{p.t}</h2><p>{p.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap two">
          <div>
            <p className="eyebrow" data-reveal>Founder</p>
            <h2 className="h2" data-words>Hammad Mir</h2>
            <p className="eyebrow" data-reveal style={{ marginTop: 12 }}>CEO &amp; Founder</p>
          </div>
          <p className="lead" data-reveal>
            Hammad Mir founded HAMI ESTUDIO and leads the studio as CEO, shaping its design direction around a single idea: timeless by design.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow" data-reveal>Studio values</p>
          <ul className="values">
            {VALUES.map((v, i) => (
              <li key={v.t} data-reveal data-delay={i * 0.08}>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <p className="eyebrow" data-reveal>Team</p>
          <h2 className="h2" data-words>The people behind the studio.</h2>
          <div className="team">
            {TEAM.map((m) => (
              <div key={m.name} className="member" data-reveal>
                <div className="member__mono" aria-hidden="true">{m.initials}</div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      <section className="section cta">
        <div className="wrap cta__in">
          <h2 className="h1">LET'S CREATE SOMETHING TIMELESS.</h2>
          <Link href="/contact" className="btn btn--light">START YOUR PROJECT <Arrow /></Link>
        </div>
      </section>
    </main>
  );
}
