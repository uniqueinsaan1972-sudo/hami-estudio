import { useId } from "react";

/**
 * Original, abstract architectural illustration used wherever a real photograph
 * has not been supplied yet. It is artwork, never presented as a Hami Estudio project.
 */
const PALETTES = [
  { top: "#4a4038", mid: "#b8845a", low: "#e3b27a", wall: "#d9d0c2", slab: "#b9ad9c", ground: "#1c1713" },
  { top: "#3b3733", mid: "#a9856a", low: "#d9b99a", wall: "#e4dccf", slab: "#a79a88", ground: "#1b1714" },
  { top: "#2f3335", mid: "#8e8a7c", low: "#d2c3a2", wall: "#dcd6c8", slab: "#9c9384", ground: "#181614" },
  { top: "#463a33", mid: "#c08f62", low: "#efc48a", wall: "#d6cab8", slab: "#b3a590", ground: "#1d1814" },
  { top: "#33302c", mid: "#9a7b5e", low: "#dcb98f", wall: "#e0d7c8", slab: "#a89c89", ground: "#171412" },
  { top: "#3d3a38", mid: "#b09a80", low: "#e8d3ac", wall: "#e6dfd2", slab: "#b0a591", ground: "#1a1613" },
];

export function ArchScene({ variant = 0, className, label }: { variant?: number; className?: string; label?: string }) {
  const id = useId().replace(/:/g, "");
  const p = PALETTES[Math.abs(variant) % PALETTES.length];
  const shift = (variant % 3) * 40;
  const floors = 2 + (variant % 2);
  return (
    <svg
      className={className}
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.top} />
          <stop offset=".55" stopColor={p.mid} />
          <stop offset="1" stopColor={p.low} />
        </linearGradient>
        <linearGradient id={`w${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6c987" />
          <stop offset="1" stopColor="#c98a4a" />
        </linearGradient>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.low} stopOpacity=".55" />
          <stop offset="1" stopColor={p.ground} />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill={`url(#s${id})`} />
      {/* distant hills */}
      <path d={`M0 640 Q300 ${590 - shift / 4} 620 625 T1240 610 T1600 630 V700 H0Z`} fill={p.top} opacity=".45" />
      {/* water / ground */}
      <rect y="690" width="1600" height="310" fill={`url(#g${id})`} />
      {/* building */}
      <g transform={`translate(${shift} 0)`}>
        <rect x="190" y={640 - floors * 120} width="1080" height="26" fill={p.slab} />
        {Array.from({ length: floors }).map((_, i) => {
          const top = 666 - (floors - i) * 120 + 0;
          return (
            <g key={i}>
              <rect x={i % 2 ? 330 : 230} y={top} width={i % 2 ? 860 : 980} height="94" fill={`url(#w${id})`} opacity=".92" />
              {Array.from({ length: 7 }).map((__, k) => (
                <rect key={k} x={(i % 2 ? 330 : 230) + (k + 1) * (i % 2 ? 107 : 122)} y={top} width="5" height="94" fill={p.wall} opacity=".85" />
              ))}
              <rect x={i % 2 ? 300 : 210} y={top + 94} width={i % 2 ? 920 : 1040} height="26" fill={p.slab} />
            </g>
          );
        })}
        <rect x="190" y="660" width="1080" height="30" fill={p.wall} opacity=".9" />
        {/* reflection */}
        <rect x="230" y="700" width="980" height="120" fill="#f0b46d" opacity=".12" />
        <rect x="330" y="730" width="760" height="70" fill="#f0b46d" opacity=".1" />
      </g>
      {/* tree */}
      <g opacity=".92" fill="#14110e">
        <rect x="1388" y="470" width="10" height="230" />
        <circle cx="1392" cy="450" r="92" />
        <circle cx="1330" cy="500" r="64" />
        <circle cx="1450" cy="500" r="60" />
      </g>
    </svg>
  );
}
