import { useId } from "react";

type Variant = "waves" | "corner" | "glass";
type Tone = "dark" | "light";

/** Paper-cut layers, pinned to the top-right corner. Paths run past the viewBox so no edge lines show. */
const TR = [
  "M1300 -60 L830 -60 L830 0 C790 90 850 170 930 235 C1010 300 995 375 905 410 C790 455 705 525 690 650 C683 725 715 780 770 800 L780 860 L1300 860 Z",
  "M1300 -60 L905 -60 L905 0 C880 95 930 165 985 215 C1045 268 1025 325 950 355 C845 397 782 468 776 585 C772 672 800 745 848 800 L856 860 L1300 860 Z",
  "M1300 175 L1200 190 C1110 215 1040 300 1038 420 C1036 560 1100 700 1200 800 L1300 860 Z",
];
/** Matching layers for the bottom-left corner. */
const BL = [
  "M-60 556 L0 556 C150 552 290 626 365 730 C385 758 398 780 410 800 L420 860 L-60 860 Z",
  "M-60 640 L0 640 C110 636 215 690 255 770 L270 800 L275 860 L-60 860 Z",
];

/**
 * Decorative, non-interactive background. Put inside a section with the `has-bd` class.
 * waves  = paper-cut layers in two corners      corner = the top-right cluster only
 * glass  = soft translucent orbs                (colours come from the --bd-* variables in CSS)
 */
export function Backdrop({ variant = "waves", tone = "dark" }: { variant?: Variant; tone?: Tone }) {
  const uid = useId().replace(/:/g, "");
  const shadow = tone === "dark" ? { c: "#080808", o: 0.6 } : { c: "#777777", o: 0.3 };

  if (variant === "glass") {
    return (
      <div className={`bd bd--glass bd--${tone}`} aria-hidden="true">
        <span className="bd__orb bd__orb--1" />
        <span className="bd__orb bd__orb--2" />
        <span className="bd__orb bd__orb--3" />
      </div>
    );
  }

  const filter = (
    <defs>
      <filter id={`sh${uid}`} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="-5" dy="7" stdDeviation="9" floodColor={shadow.c} floodOpacity={shadow.o} />
      </filter>
    </defs>
  );

  return (
    <div className={`bd bd--${variant} bd--${tone}`} aria-hidden="true">
      <svg className="bd__tr" viewBox="680 0 520 800" preserveAspectRatio="xMaxYMin meet">
        {filter}
        {TR.map((d, i) => (
          <path key={i} d={d} className={`bd__l bd__l${i + 1}`} filter={`url(#sh${uid})`} />
        ))}
        <path d={TR[1]} className="bd__gold" transform="translate(-10 6)" />
        <path d={TR[2]} className="bd__gold bd__gold--2" transform="translate(-8 5)" />
      </svg>
      {variant === "waves" && (
        <svg className="bd__bl" viewBox="0 520 420 280" preserveAspectRatio="xMinYMax meet">
          {filter}
          {BL.map((d, i) => (
            <path key={i} d={d} className={`bd__l bd__l${i + 1}`} filter={`url(#sh${uid})`} />
          ))}
          <circle cx="62" cy="722" r="112" className="bd__ring" />
          <path d={BL[0]} className="bd__gold" transform="translate(8 -7)" />
        </svg>
      )}
    </div>
  );
}
