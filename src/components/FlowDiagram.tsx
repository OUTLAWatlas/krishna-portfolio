import type { FlowNode } from "@/data/portfolio";

const C = {
  line: "var(--color-line-strong)",
  ink: "var(--color-ink)",
  slate: "var(--color-slate)",
  cyan: "var(--color-cyan)",
  surface: "var(--color-surface)",
};

function Horizontal({ nodes, id }: { nodes: FlowNode[]; id: string }) {
  const W = 560;
  const H = 104;
  const gap = 26;
  const n = nodes.length;
  const w = (W - gap * (n - 1)) / n;
  const y = 28;
  const h = 52;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-labelledby={`${id}-h`}>
      <title id={`${id}-h`}>{`Data flow: ${nodes.map((x) => x.label).join(" to ")}`}</title>
      <defs>
        <marker id={`${id}-ah`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={C.cyan} />
        </marker>
      </defs>
      <text x="0" y="12" fill={C.slate} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.08em">
        DATA_FLOW // {n} STAGES
      </text>
      {nodes.map((node, i) => {
        const x = i * (w + gap);
        const edge = i === 0 || i === n - 1;
        return (
          <g key={node.label}>
            <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} fill={C.surface} stroke={edge ? C.cyan : C.line} />
            <text x={x + 8} y={y + 14} fill={C.slate} fontFamily="var(--font-mono)" fontSize="7.5">
              {String(i + 1).padStart(2, "0")}
            </text>
            <text x={x + w / 2} y={y + 28} textAnchor="middle" fill={C.ink} fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="500">
              {node.label}
            </text>
            <text x={x + w / 2} y={y + 42} textAnchor="middle" fill={C.slate} fontFamily="var(--font-mono)" fontSize="8.5">
              {node.detail}
            </text>
            {i < n - 1 && (
              <line
                x1={x + w + 2}
                y1={y + h / 2}
                x2={x + w + gap - 3}
                y2={y + h / 2}
                stroke={C.cyan}
                strokeWidth="1"
                markerEnd={`url(#${id}-ah)`}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Vertical({ nodes, id }: { nodes: FlowNode[]; id: string }) {
  const W = 320;
  const h = 40;
  const gap = 20;
  const top = 22;
  const n = nodes.length;
  const H = top + n * h + (n - 1) * gap + 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full max-w-[420px]" role="img" aria-labelledby={`${id}-v`}>
      <title id={`${id}-v`}>{`Data flow: ${nodes.map((x) => x.label).join(" to ")}`}</title>
      <defs>
        <marker id={`${id}-av`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={C.cyan} />
        </marker>
      </defs>
      <text x="0" y="10" fill={C.slate} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.08em">
        DATA_FLOW // {n} STAGES
      </text>
      {nodes.map((node, i) => {
        const y = top + i * (h + gap);
        const edge = i === 0 || i === n - 1;
        return (
          <g key={node.label}>
            <rect x="0.5" y={y + 0.5} width={W - 1} height={h - 1} fill={C.surface} stroke={edge ? C.cyan : C.line} />
            <text x="12" y={y + 24} fill={C.slate} fontFamily="var(--font-mono)" fontSize="9">
              {String(i + 1).padStart(2, "0")}
            </text>
            <text x="38" y={y + 24} fill={C.ink} fontFamily="var(--font-mono)" fontSize="11" fontWeight="500">
              {node.label}
            </text>
            <text x={W - 12} y={y + 24} textAnchor="end" fill={C.slate} fontFamily="var(--font-mono)" fontSize="9.5">
              {node.detail}
            </text>
            {i < n - 1 && (
              <line x1="38" y1={y + h + 1} x2="38" y2={y + h + gap - 3} stroke={C.cyan} strokeWidth="1" markerEnd={`url(#${id}-av)`} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function FlowDiagram({ nodes, id }: { nodes: FlowNode[]; id: string }) {
  return (
    <>
      <div className="hidden xl:block">
        <Horizontal nodes={nodes} id={`${id}-x`} />
      </div>
      <div className="xl:hidden">
        <Vertical nodes={nodes} id={`${id}-y`} />
      </div>
    </>
  );
}
