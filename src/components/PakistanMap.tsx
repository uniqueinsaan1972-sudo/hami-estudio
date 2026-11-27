import { PAKISTAN, STOPS } from "../data/pakistan-map";

/** Pure SVG map: dark land, thin white outline, orange route and city dots. */
export function PakistanMap() {
  const { w, h, d } = PAKISTAN;
  const route = STOPS.map((c) => `${c.x},${c.y}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Map of Pakistan with Murree, Islamabad, Gujrat, Lahore and Karachi marked">
      <g className="mp__lines" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => <line key={`v${i}`} x1={(i + 1) * 40} x2={(i + 1) * 40} y1="0" y2={h} />)}
        {Array.from({ length: 10 }).map((_, i) => <line key={`h${i}`} y1={(i + 1) * 40} y2={(i + 1) * 40} x1="0" x2={w} />)}
      </g>
      <path className="mp__land" d={d} pathLength={1} />
      <polyline className="mp__route" points={route} pathLength={1} fill="none" />
      {STOPS.map((c, i) => c.minor ? (
        <g key={i} className="mp__city mp__city--minor" data-x={c.x} data-y={c.y}>
          <circle className="mp__dot" cx={c.x} cy={c.y} r="2.2" />
        </g>
      ) : (
        <g key={c.name} className="mp__city" data-x={c.x} data-y={c.y}>
          <circle className="mp__ring" cx={c.x} cy={c.y} r="5" />
          <circle className="mp__dot" cx={c.x} cy={c.y} r="4.5" />
          <text className="mp__name" x={c.side === "left" ? c.x - 14 : c.x + 14} y={c.y + 4.5} textAnchor={c.side === "left" ? "end" : "start"}>{c.name}</text>
        </g>
      ))}
    </svg>
  );
}
