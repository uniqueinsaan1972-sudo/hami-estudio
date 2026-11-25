/** Isometric tower drawn in SVG. Each floor = one studio fact. Pure/presentational so it can be tested in isolation. */
export const TOWER = { cx: 200, h: 62, yc0: 340, floors: 4 } as const;
const wOf = (i: number) => 128 - i * 12;
const ycOf = (i: number) => TOWER.yc0 - i * TOWER.h;
const rh = (cx: number, cy: number, w: number) => `${cx},${cy - w / 2} ${cx + w},${cy} ${cx},${cy + w / 2} ${cx - w},${cy}`;

interface SlabProps { cx: number; yc: number; w: number; h: number; windows?: boolean; seed?: number }

function Slab({ cx, yc, w, h, windows = true, seed = 0 }: SlabProps) {
  const L = `${cx - w},${yc} ${cx},${yc + w / 2} ${cx},${yc + w / 2 + h} ${cx - w},${yc + h}`;
  const R = `${cx + w},${yc} ${cx},${yc + w / 2} ${cx},${yc + w / 2 + h} ${cx + w},${yc + h}`;
  const win = (side: number) =>
    [0, 1, 2, 3, 4].map((k) => (
      <rect key={k} className="sx__win" style={{ animationDelay: `${((k * 7 + seed * 3 + side * 4) % 9) * 0.55}s` }}
        x={((k + 0.18) * w) / 5} y={h * 0.22} width={((w / 5) * 0.64)} height={h * 0.5} />
    ));
  return (
    <>
      <polygon className="sx__face" points={L} />
      {windows && <g transform={`translate(${cx - w} ${yc}) matrix(1 .5 0 1 0 0)`}>{win(0)}</g>}
      <polygon className="sx__face sx__face--r" points={R} />
      {windows && <g transform={`translate(${cx} ${yc + w / 2}) matrix(1 -.5 0 1 0 0)`}>{win(1)}</g>}
      <polygon className="sx__top" points={rh(cx, yc, w)} />
    </>
  );
}

/** active = floor in view (brightest); litFrom = floors with index >= litFrom stay switched on. */
export function Tower({ active, litFrom }: { active: number; litFrom: number }) {
  const { cx, h, floors, yc0 } = TOWER;
  const ground = yc0 + h;
  return (
    <svg viewBox="0 40 400 470" role="img" aria-label="Isometric tower: each floor represents one fact about the studio">
      <g className="sx__guide">
        <polygon className="sx__plan" points={rh(cx, ground, 168)} />
        <line className="sx__scale" x1="352" y1={ground} x2="352" y2={yc0 - (floors - 1) * h - 10} />
        {Array.from({ length: floors + 1 }).map((_, k) => <line key={k} className="sx__scale" x1="346" x2="358" y1={ground - k * h} y2={ground - k * h} />)}
      </g>
      <polygon className="sx__shadow" points={rh(cx, ground + 6, 150)} />
      {Array.from({ length: floors }).map((_, i) => (
        <g key={i} className={`sx__fl${i >= litFrom ? " is-lit" : ""}${active === i ? " is-on" : ""}`} data-i={i}>
          <Slab cx={cx} yc={ycOf(i)} w={wOf(i)} h={h} seed={i} />
        </g>
      ))}
      <g className="sx__roof">
        <Slab cx={cx} yc={ycOf(floors - 1) - 14} w={64} h={14} windows={false} />
        <line className="sx__ant" x1={cx} x2={cx} y1={ycOf(floors - 1) - 14 - 32} y2={64} />
        <circle className="sx__beacon" cx={cx} cy={64} r={3.2} />
      </g>
    </svg>
  );
}
