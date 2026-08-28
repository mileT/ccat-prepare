import { useId } from "react";
import type { FigureSpec, Fill, FoldStep, Mark, ShapeName, Visual } from "../types";

const FILL: Record<Fill, string> = {
  black: "#1c2434",
  white: "#fffdf8",
  gray: "#8b8490",
  none: "none",
  hatch: "url(#ccat-hatch)",
};

function polar(cx: number, cy: number, r: number, angle: number): string {
  const a = ((angle - 90) * Math.PI) / 180;
  return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
}

function polygon(cx: number, cy: number, r: number, sides: number, rot = 0): string {
  return Array.from({ length: sides }, (_, i) => polar(cx, cy, r, (360 / sides) * i + rot)).join(" ");
}

function starPath(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 5; i += 1) {
    pts.push(polar(cx, cy, r, (360 / 5) * i));
    pts.push(polar(cx, cy, r * 0.4, (360 / 5) * i + 36));
  }
  return pts.join(" ");
}

function shapePath(shape: ShapeName, cx: number, cy: number, r: number): { type: "circle" | "ellipse" | "poly" | "plus" | "arrow"; d?: string; rx?: number; ry?: number } {
  if (shape === "circle") return { type: "circle" };
  if (shape === "oval") return { type: "ellipse", rx: r * 1.15, ry: r * 0.7 };
  if (shape === "square") return { type: "poly", d: polygon(cx, cy, r, 4, 45) };
  if (shape === "diamond") return { type: "poly", d: polygon(cx, cy, r, 4, 0) };
  if (shape === "triangle") return { type: "poly", d: polygon(cx, cy, r, 3, 0) };
  if (shape === "pentagon") return { type: "poly", d: polygon(cx, cy, r, 5, 0) };
  if (shape === "hexagon") return { type: "poly", d: polygon(cx, cy, r, 6, 0) };
  if (shape === "star") return { type: "poly", d: starPath(cx, cy, r) };
  if (shape === "rect") return { type: "poly", d: `${cx - r},${cy - r * 0.62} ${cx + r},${cy - r * 0.62} ${cx + r},${cy + r * 0.62} ${cx - r},${cy + r * 0.62}` };
  if (shape === "plus") return { type: "plus" };
  return { type: "arrow" };
}

function MarkShape({ mark, uid, hatchId }: { mark: Mark; uid: string; hatchId: string }) {
  const cx = (mark.x ?? 0.5) * 100;
  const cy = (mark.y ?? 0.5) * 100;
  const r = (mark.size ?? 0.72) * 36;
  const fill = paint(mark.fill, hatchId);
  const stroke = mark.fill === "none" || mark.fill === "white" || mark.fill === "hatch" ? FILL.black : fill === FILL.black ? "none" : FILL.black;
  const sw = mark.fill === "none" || mark.fill === "white" || mark.fill === "hatch" ? 3 : 1.5;
  const drawn = shapePath(mark.shape, cx, cy, r);
  const transform = mark.rotate ? `rotate(${mark.rotate} ${cx} ${cy})` : undefined;

  if (drawn.type === "circle") {
    return <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={sw} transform={transform} />;
  }
  if (drawn.type === "ellipse") {
    return (
      <ellipse
        cx={cx}
        cy={cy}
        rx={drawn.rx}
        ry={drawn.ry}
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
        transform={transform}
      />
    );
  }
  if (drawn.type === "plus") {
    const t = r * 0.28;
    return (
      <g transform={transform}>
        <rect x={cx - t} y={cy - r} width={t * 2} height={r * 2} rx={2} fill={fill} stroke={stroke} strokeWidth={sw} />
        <rect x={cx - r} y={cy - t} width={r * 2} height={t * 2} rx={2} fill={fill} stroke={stroke} strokeWidth={sw} />
      </g>
    );
  }
  if (drawn.type === "arrow") {
    const path = `M ${cx - r * 0.15} ${cy - r * 0.55} L ${cx - r * 0.15} ${cy + r * 0.1} L ${cx - r * 0.45} ${cy + r * 0.1} L ${cx} ${cy + r * 0.7} L ${cx + r * 0.45} ${cy + r * 0.1} L ${cx + r * 0.15} ${cy + r * 0.1} L ${cx + r * 0.15} ${cy - r * 0.55} Z`;
    return <path d={path} fill={fill} stroke={stroke} strokeWidth={sw} transform={transform} />;
  }
  return (
    <polygon
      points={drawn.d}
      fill={fill}
      stroke={stroke}
      strokeWidth={sw}
      transform={transform}
      strokeLinejoin="round"
      data-uid={uid}
    />
  );
}

function HatchDefs({ id }: { id: string }) {
  return (
    <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#fffdf8" />
      <line x1="0" y1="0" x2="0" y2="6" stroke="#1c2434" strokeWidth="2" />
    </pattern>
  );
}

function paint(fill: Fill | undefined, hatchId: string): string {
  const value = fill ?? "black";
  if (value === "hatch") return `url(#${hatchId})`;
  return FILL[value];
}

export function FigureSvg({ spec, size = 92 }: { spec: FigureSpec; size?: number }) {
  const uid = useId().replace(/:/g, "");
  const hatchId = `hatch-${uid}`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs>
        <HatchDefs id={hatchId} />
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="8" fill="#fffdf8" stroke="#d8d0c4" strokeWidth="1.5" />
      {spec.split && spec.splitFills ? <SplitFills spec={spec} hatchId={hatchId} /> : null}
      {(spec.marks ?? []).map((item, i) => (
        <MarkShape key={i} mark={item} uid={`${uid}-${i}`} hatchId={hatchId} />
      ))}
      {(spec.holes ?? []).map((hole, i) => (
        <circle key={`h${i}`} cx={hole.x * 100} cy={hole.y * 100} r={(hole.r ?? 0.07) * 100} fill="#1c2434" />
      ))}
    </svg>
  );
}

function SplitFills({ spec, hatchId }: { spec: FigureSpec; hatchId: string }) {
  const [a, b] = spec.splitFills ?? ["white", "white"];
  if (spec.split === "h") {
    return (
      <>
        <rect x="8" y="8" width="84" height="42" fill={paint(a, hatchId)} />
        <rect x="8" y="50" width="84" height="42" fill={paint(b, hatchId)} />
        <line x1="8" y1="50" x2="92" y2="50" stroke={FILL.black} strokeWidth="2" />
      </>
    );
  }
  if (spec.split === "v") {
    return (
      <>
        <rect x="8" y="8" width="42" height="84" fill={paint(a, hatchId)} />
        <rect x="50" y="8" width="42" height="84" fill={paint(b, hatchId)} />
        <line x1="50" y1="8" x2="50" y2="92" stroke={FILL.black} strokeWidth="2" />
      </>
    );
  }
  if (spec.split === "d1") {
    return (
      <>
        <polygon points="8,8 92,8 8,92" fill={paint(a, hatchId)} />
        <polygon points="92,8 92,92 8,92" fill={paint(b, hatchId)} />
        <line x1="8" y1="92" x2="92" y2="8" stroke={FILL.black} strokeWidth="2" />
      </>
    );
  }
  return (
    <>
      <polygon points="8,8 92,8 92,92" fill={paint(a, hatchId)} />
      <polygon points="8,8 8,92 92,92" fill={paint(b, hatchId)} />
      <line x1="8" y1="8" x2="92" y2="92" stroke={FILL.black} strokeWidth="2" />
    </>
  );
}

function FoldPaper({ step, size }: { step: FoldStep; size: number }) {
  const uid = useId().replace(/:/g, "");
  const markerId = `arrow-${uid}`;
  const x = step.x * 100;
  const y = step.y * 100;
  const w = step.w * 100;
  const h = step.h * 100;
  const midX = x + w / 2;
  const midY = y + h / 2;
  let arrow = "";
  if (step.foldArrow === "up") arrow = `M ${midX} ${y + h * 0.88} L ${midX} ${y + h * 0.55}`;
  if (step.foldArrow === "down") arrow = `M ${midX} ${y + h * 0.12} L ${midX} ${y + h * 0.45}`;
  if (step.foldArrow === "left") arrow = `M ${x + w * 0.88} ${midY} L ${x + w * 0.55} ${midY}`;
  if (step.foldArrow === "right") arrow = `M ${x + w * 0.12} ${midY} L ${x + w * 0.45} ${midY}`;

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <rect x="4" y="4" width="92" height="92" rx="8" fill="#efe8d8" stroke="#d8d0c4" strokeWidth="1.5" />
      <rect x={x} y={y} width={w} height={h} fill="#fffdf8" stroke="#1c2434" strokeWidth="2.2" />
      {step.foldLine === "h" ? (
        <line
          x1={x + 4}
          y1={midY}
          x2={x + w - 4}
          y2={midY}
          stroke="#b4412e"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      ) : null}
      {step.foldLine === "v" ? (
        <line
          x1={midX}
          y1={y + 4}
          x2={midX}
          y2={y + h - 4}
          stroke="#b4412e"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      ) : null}
      {arrow ? (
        <path d={arrow} stroke="#b4412e" strokeWidth="3" fill="none" markerEnd={`url(#${markerId})`} />
      ) : null}
      <defs>
        <marker id={markerId} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#b4412e" />
        </marker>
      </defs>
      {(step.holes ?? []).map((hole, i) => (
        <circle key={i} cx={x + hole.x * w} cy={y + hole.y * h} r={Math.min(w, h) * 0.08} fill="#1c2434" />
      ))}
    </svg>
  );
}

export function VisualView({ visual, size = 92 }: { visual: Visual; size?: number }) {
  if (visual.kind === "figure") {
    return <FigureSvg spec={visual.spec} size={size} />;
  }
  if (visual.kind === "row") {
    return (
      <div className="figure-row">
        {visual.figures.map((spec, i) => (
          <FigureSvg key={i} spec={spec} size={size} />
        ))}
      </div>
    );
  }
  if (visual.kind === "matrix") {
    const cols = visual.cells[0]?.length ?? 1;
    return (
      <div className="figure-matrix" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {visual.cells.flatMap((row, r) =>
          row.map((cell, c) => (
            <div key={`${r}-${c}`} className="matrix-cell">
              {cell ? (
                <FigureSvg spec={cell} size={size * 0.92} />
              ) : (
                <div className="matrix-missing">?</div>
              )}
            </div>
          )),
        )}
      </div>
    );
  }
  return (
    <div className="fold-row">
      {visual.steps.map((step, i) => (
        <div key={i} className="fold-step">
          {i > 0 ? <span className="fold-chevron">→</span> : null}
          <FoldPaper step={step} size={size} />
        </div>
      ))}
    </div>
  );
}
