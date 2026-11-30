import { useState } from "react";
import { REVIEWS } from "../data/site";
import { Backdrop } from "./Backdrop";
import { prefersReducedMotion } from "../lib/hooks";

const SLIDE_MS = 7000;

function Stars() {
  return (
    <span className="rv__stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((n) => (
        <svg key={n} width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.6l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17.6 6.1 20.8l1.2-6.6L2.4 9.6l6.7-.9z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

/** Client reviews: a quiet index of names beside one quote at a time, advanced by a thin progress line. */
export function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const r = REVIEWS[i];
  const next = () => {
    if (prefersReducedMotion()) return;
    setI((v) => (v + 1) % REVIEWS.length);
  };

  return (
    <section className="section rv has-bd" aria-labelledby="rv-h">
      <Backdrop variant="corner" tone="dark" />
      <div className="wrap rv__grid">
        <div className="rv__side">
          <p className="eyebrow" data-reveal>Client reviews</p>
          <h2 id="rv-h" className="h2" data-words>Kind words from clients.</h2>
          <div className="rv__score" data-reveal>
            <b>5.0</b>
            <Stars />
            <span>{REVIEWS.length} five-star reviews</span>
          </div>
          <ul className="rv__list" role="tablist" aria-label="Reviews" data-reveal>
            {REVIEWS.map((x, k) => (
              <li key={x.name} role="presentation">
                <button
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  className={k === i ? "is-on" : undefined}
                  onClick={() => setI(k)}
                >
                  <span className="rv__av" aria-hidden="true">{x.name.charAt(0).toUpperCase()}</span>
                  <span className="rv__nm">{x.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <figure
          className="rv__panel"
          role="tabpanel"
          aria-live="off"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          data-reveal
        >
          <span
            key={i}
            className="rv__bar"
            aria-hidden="true"
            style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
            onAnimationEnd={next}
          />
          <div key={`q${i}`} className="rv__body">
            <svg className="rv__mark" width="28" height="22" viewBox="0 0 28 22" aria-hidden="true">
              <path d="M0 22V11.4C0 4.6 3.9.7 10.5 0l1 3.3C7.9 4.3 6.2 6.4 6 9.6h5.4V22zm16 0V11.4C16 4.6 19.9.7 26.5 0l1 3.3c-3.6 1-5.3 3.1-5.5 6.3h5.4V22z" fill="currentColor" />
            </svg>
            <blockquote>
              <p>{r.quote}</p>
            </blockquote>
            <figcaption>
              <span className="rv__who">{r.name}</span>
              <Stars />
            </figcaption>
          </div>
          <span className="rv__count" aria-hidden="true">{String(i + 1).padStart(2, "0")} / {String(REVIEWS.length).padStart(2, "0")}</span>
        </figure>
      </div>
    </section>
  );
}
