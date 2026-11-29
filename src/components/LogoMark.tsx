/**
 * Official HAMI ESTUDIÓ monogram (client logo, 2025 refresh): an H whose crossbar is split into two offset, slanted blocks.
 * Square 100 x 100 grid. Monochrome: inherits `currentColor`. Never stretch, rotate or add effects other than the intro / footer 3D.
 */
export const LOGO_PATH = "M0 0H22.3V60.2L55.3 51.3V30.4L77 24.5V0H100V100H77V45.7L55.3 51.3V71.7L22.3 80.9V100H0Z";
export const LOGO_VIEWBOX = "0 0 100 100";

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} fill="currentColor" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      <path d={LOGO_PATH} />
    </svg>
  );
}
