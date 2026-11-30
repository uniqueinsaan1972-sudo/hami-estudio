import { useRef, useState } from "react";
import { useReveals } from "../lib/hooks";
import { Link } from "../lib/router";
import { FAQS } from "../data/faq";
import { Backdrop } from "../components/Backdrop";
import { SITE, waLink } from "../data/site";

export default function Faq() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  useReveals(ref);

  return (
    <main ref={ref} className="page-top faq">
      <section className="section has-bd">
        <Backdrop variant="corner" tone="dark" />
        <div className="wrap faq__grid">
          <header className="faq__head">
            <p className="eyebrow" data-reveal>FAQ</p>
            <h1 className="h1" data-words>Questions, answered.</h1>
            <p className="lead" data-reveal>The things clients ask us most often. If yours is not here, just ask.</p>
            <div className="faq__help" data-reveal>
              <a href={waLink()} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
          </header>

          <ul className="faq__list" data-reveal>
            {FAQS.map((f, i) => {
              const on = open === i;
              return (
                <li key={f.q} className={`faq__item${on ? " is-open" : ""}`}>
                  <h2 className="faq__q">
                    <button type="button" id={`faq-q${i}`} aria-expanded={on} aria-controls={`faq-a${i}`} onClick={() => setOpen(on ? null : i)}>
                      <span>{f.q}</span>
                      <i aria-hidden="true" />
                    </button>
                  </h2>
                  <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className="faq__a">
                    <div>
                      <p>{f.a}</p>
                      {f.link && <Link href={f.link.href} className="faq__more">{f.link.label} →</Link>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
