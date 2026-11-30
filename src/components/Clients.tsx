import { CLIENTS } from "../data/site";

/** "Trusted by" strip: light single-colour marks drifting slowly between two hairlines. */
export function Clients() {
  return (
    <section className="section cl blueprint" aria-labelledby="cl-h">
      <div className="wrap">
        <div className="cl__head">
          <div>
            <p className="eyebrow" data-reveal>Our clients</p>
            <h2 id="cl-h" className="h2" data-words>Trusted by our clients.</h2>
          </div>
          <p className="head__p" data-reveal>
            Housing schemes, hospitality brands and public institutions across Pakistan.
          </p>
        </div>
      </div>

      <div className="cl__rail" data-reveal>
        <div className="cl__track">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} className="cl__set" aria-hidden={copy > 0 ? "true" : undefined}>
              {CLIENTS.map((c) => (
                <li key={c.name} className="cl__item">
                  <img src={c.logo} alt={copy === 0 ? c.name : ""} width={c.w} height={c.h} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
