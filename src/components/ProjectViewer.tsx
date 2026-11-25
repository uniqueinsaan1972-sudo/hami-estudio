import { useState } from "react";
import type { ImageAsset, Project } from "../data/types";
import { Picture } from "./Picture";

type Stage = "before" | "render" | "final";

function Compare({ before, after }: { before: ImageAsset; after: ImageAsset }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="compare">
      <div className="compare__layer">
        <Picture image={after} sizes="(min-width: 1000px) 70vw, 100vw" />
      </div>
      <div className="compare__layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Picture image={before} sizes="(min-width: 1000px) 70vw, 100vw" />
      </div>
      <span className="compare__tag compare__tag--l">Before</span>
      <span className="compare__tag compare__tag--r">Final</span>
      <div className="compare__handle" style={{ left: `${pos}%` }} aria-hidden="true" />
      <input
        className="compare__range"
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and final photography"
      />
    </div>
  );
}

/** Before / 3D / Final switcher. Only stages that really exist are shown. */
export function ProjectViewer({ project }: { project: Project }) {
  const stages = (
    [
      ["before", "Before", project.before],
      ["render", "3D Visualization", project.renders],
      ["final", "Final", project.final],
    ] as [Stage, string, ImageAsset[] | undefined][]
  ).filter(([, , imgs]) => imgs && imgs.length > 0);

  const [stage, setStage] = useState<Stage>(stages[0]?.[0] ?? "final");
  const [idx, setIdx] = useState(0);
  if (stages.length === 0) return null;

  const imgs = stages.find(([s]) => s === stage)![2]!;
  const canCompare = project.before?.length && project.final?.length;

  return (
    <div className="viewer">
      <div className="tabs" role="tablist" aria-label="Project imagery">
        {stages.map(([s, label]) => (
          <button
            key={s}
            role="tab"
            aria-selected={stage === s}
            className={stage === s ? "is-on" : ""}
            onClick={() => {
              setStage(s);
              setIdx(0);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="viewer__main">
        <Picture image={imgs[Math.min(idx, imgs.length - 1)]} sizes="(min-width: 1000px) 70vw, 100vw" />
        {stage === "render" && <span className="viewer__note">3D visualization — concept imagery, not the completed building</span>}
      </div>
      {imgs.length > 1 && (
        <ul className="viewer__thumbs">
          {imgs.map((im, i) => (
            <li key={im.src}>
              <button onClick={() => setIdx(i)} aria-label={`Show image ${i + 1}`} className={i === idx ? "is-on" : ""}>
                <Picture image={im} sizes="120px" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {canCompare ? (
        <div className="viewer__compare">
          <h3 className="h3">Before / Final</h3>
          <Compare before={project.before![0]} after={project.final![0]} />
        </div>
      ) : null}
    </div>
  );
}
