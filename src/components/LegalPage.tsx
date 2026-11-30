import { useRef, type ReactNode } from "react";
import { useReveals } from "../lib/hooks";
import { Link } from "../lib/router";
import { LEGAL_UPDATED, type LegalSection } from "../data/legal";
import { SITE } from "../data/site";
import { Backdrop } from "./Backdrop";

interface Props {
  path: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

/** Shared layout for Terms and Privacy: quiet reading column with a sticky contents list. */
export function LegalPage({ path, title, intro, sections }: Props) {
  const ref = useRef<HTMLElement>(null);
  useReveals(ref);

  const render = (s: LegalSection) => {
    const out: ReactNode[] = [];
    let items: string[] = [];
    const flush = (k: number) => {
      if (!items.length) return;
      out.push(<ul key={`l${k}`}>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>);
      items = [];
    };
    s.body.forEach((line, k) => {
      if (line.startsWith("- ")) items.push(line.slice(2));
      else {
        flush(k);
        out.push(<p key={k}>{line}</p>);
      }
    });
    flush(999);
    if (s.id === "contact") {
      out.push(
        <p key="c">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <br />
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
        </p>
      );
    }
    return out;
  };

  return (
    <main ref={ref} className="page-top legal">
      <section className="section has-bd">
        <Backdrop variant="corner" tone="dark" />
        <div className="wrap">
          <header className="legal__head">
            <p className="eyebrow" data-reveal>Legal</p>
            <h1 className="h1" data-words>{title}</h1>
            <p className="legal__meta" data-reveal>Last updated {LEGAL_UPDATED}</p>
            <p className="lead legal__intro" data-reveal>{intro}</p>
          </header>

          <div className="legal__grid">
            <nav className="legal__toc" aria-label="On this page" data-reveal>
              <p className="legal__toc-h">On this page</p>
              <ol>
                {sections.map((s) => (
                  <li key={s.id}><Link href={`${path}#${s.id}`}>{s.title}</Link></li>
                ))}
              </ol>
            </nav>

            <div className="legal__body">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="legal__sec" data-reveal>
                  <h2 className="h3"><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{s.title}</h2>
                  {render(s)}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
