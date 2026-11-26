/**
 * Isometric architectural tower in SVG, built bottom-up for the scroll story.
 * The ground floor has an entrance arch that echoes the HAMI ESTUDIO symbol. Presentational only.
 */
export const TOWER = { cx: 200, h: 62, yc0: 340, floors: 4 } as const;
const wOf = (i: number) => 128 - i * 12;
const ycOf = (i: number) => TOWER.yc0 - i * TOWER.h;
const rh = (cx: number, cy: number, w: number) => `${cx},${cy - w / 2} ${cx + w},${cy} ${cx},${cy + w / 2} ${cx - w},${cy}`;

interface SlabProps { cx: number; yc: number; w: number; h: number; windows?: boolean; door?: boolean }

function Slab({ cx, yc, w, h, windows = true, door = false }: SlabProps) {
  const L = `${cx - w},${yc} ${cx},${yc + w / 2} ${cx},${yc + w / 2 + h} ${cx - w},${yc + h}`;
  const R = `${cx + w},${yc} ${cx},${yc + w / 2} ${cx},${yc + w / 2 + h} ${cx + w},${yc + h}`;
  const win = (skipMiddle: boolean) =>
    [0, 1, 2, 3, 4].filter((k) => !(skipMiddle && k === 2)).map((k) => (
      <rect key={k} className="sx__win" x={((k + 0.18) * w) / 5} y={h * 0.2} width={(w / 5) * 0.64} height={h * 0.5} />
    ));
  const x1 = w * 0.42, x2 = w * 0.58, r = (x2 - x1) / 2, ya = h - 24;
  return (
    <>
      <polygon className="sx__face" points={L} />
      {windows && <g transform={`translate(${cx - w} ${yc}) matrix(1 .5 0 1 0 0)`}>{win(false)}</g>}
      <polygon className="sx__face sx__face--r" points={R} />
      {windows && (
        <g transform={`translate(${cx} ${yc + w / 2}) matrix(1 -.5 0 1 0 0)`}>
          {win(door)}
          {door && <path className="sx__win sx__door" d={`M${x1} ${h}V${ya}A${r} ${r} 0 0 1 ${x2} ${ya}V${h}Z`} />}
        </g>
      )}
      <polygon className="sx__top" points={rh(cx, yc, w)} />
    </>
  );
}

export function Tower() {
  const { cx, h, floors, yc0 } = TOWER;
  const ground = yc0 + h;
  return (
    <svg viewBox="0 40 400 470" role="img" aria-label="Isometric architectural tower that is built and lit floor by floor as you scroll">
      <defs>
        <linearGradient id="sxL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#262626" /><stop offset="1" stopColor="#0f0f0f" /></linearGradient>
        <linearGradient id="sxR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#343434" /><stop offset="1" stopColor="#161616" /></linearGradient>
      </defs>
      <g className="sx__guide">
        <polygon className="sx__plan" points={rh(cx, ground, 168)} />
        <line className="sx__scale" x1="352" y1={ground} x2="352" y2={yc0 - (floors - 1) * h - 10} />
        {Array.from({ length: floors + 1 }).map((_, k) => <line key={k} className="sx__scale" x1="346" x2="358" y1={ground - k * h} y2={ground - k * h} />)}
      </g>
      <polygon className="sx__shadow" points={rh(cx, ground + 6, 150)} />
      {Array.from({ length: floors }).map((_, i) => (
        <g key={i} className="sx__fl" data-i={i}>
          <Slab cx={cx} yc={ycOf(i)} w={wOf(i)} h={h} door={i === 0} />
        </g>
      ))}
      <g className="sx__roof">
        <Slab cx={cx} yc={ycOf(floors - 1) - 14} w={64} h={14} windows={false} />
        <line className="sx__ant" x1={cx} x2={cx} y1={ycOf(floors - 1) - 14 - 32} y2={64} />
        <circle className="sx__beacon" cx={cx} cy={64} r={3.4} />
      </g>
    </svg>
  );
}
