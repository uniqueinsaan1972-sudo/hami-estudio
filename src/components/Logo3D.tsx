import { LOGO_PATH } from "./LogoMark";

const LAYERS = 28;

/** Monochrome extruded 3D logo: a stack of the official symbol, white on the front fading to black at the back. */
export function Logo3D() {
  return (
    <div className="l3d" aria-hidden="true">
      <div className="l3d__rot">
        {Array.from({ length: LAYERS }).map((_, i) => (
          <svg key={i} className="l3d__l" viewBox="0 0 90 120" style={{ transform: `translateZ(${-i * 1.6}px)`, color: i === 0 ? "#ffffff" : `hsl(0 0% ${Math.max(8, 62 - i * 2.2)}%)` }}>
            <path fill="currentColor" d={LOGO_PATH} />
          </svg>
        ))}
      </div>
    </div>
  );
}
