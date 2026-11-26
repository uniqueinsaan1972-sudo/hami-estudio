/**
 * Official HAMI ESTUDIO symbol, rebuilt as a vector from the Logo Construction & Standards Sheet.
 * Grid: width 9X, height 12X (9:12). Top-right concave cut (quarter-ellipse 7X x 5.5X from (2X,0) to (9X,5.5X))
 * and a bottom arch (radius 2.7X, centred at 4.5X, springing at 10X). Monochrome only: it inherits `currentColor`
 * (white on dark backgrounds, #111 on light). Never stretch, rotate, recolour or add shadows.
 */
export const LOGO_PATH = "M0 0H20A70 55 0 0 0 90 55V120H72V100A27 27 0 0 0 18 100V120H0Z";

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 120" fill="currentColor" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      <path d={LOGO_PATH} />
    </svg>
  );
}
