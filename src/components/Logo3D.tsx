import { LOGO_PATH, LOGO_VIEWBOX } from "./LogoMark";

const LAYERS = 28;

/** Monochrome extruded 3D logo: a stack of the official symbol, white on the front fading to black at the back. */
export function Logo3D() {
  return (
    <div className="l3d" aria-hidden="true">
      <div className="l3d__rot">
        {Array.from({ length: LAYERS }).map((_, i) => (
          <svg key={i} className="l3d__l" viewBox={LOGO_VIEWBOX} style={{ transform: `translateZ(${-i * 1.6}px)`, color: i === 0 ? "#FAF3E1" : `hsl(36 30% ${Math.max(9, 66 - i * 2.4)}%)` }}>
            <path fill="currentColor" d={LOGO_PATH} />
          </svg>
        ))}
      </div>
    </div>
  );
}
