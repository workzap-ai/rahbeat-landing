// A stocked shop shelf, drawn with packaging that belongs to no company: bottles, jars, cartons and packs.
// The places match what the AI reading marks: an empty stretch on the middle board, one carton out of line
// on the bottom board and one price tag missing there.
type Kind = "juice" | "jar" | "carton" | "oil" | "pack" | "can";

// kind, x, board, width, height, contents colour, label colour
const GOODS: [Kind, number, number, number, number, string, string][] = [
  ["juice", 20, 0, 24, 68, "#f59e0b", "#14532d"], ["juice", 47, 0, 24, 68, "#f59e0b", "#14532d"], ["juice", 74, 0, 24, 68, "#dc2626", "#fef3c7"], ["juice", 101, 0, 24, 68, "#dc2626", "#fef3c7"],
  ["jar", 134, 0, 34, 48, "#b45309", "#fde68a"], ["jar", 172, 0, 34, 48, "#65a30d", "#f8fafc"],
  ["carton", 216, 0, 40, 64, "#1d4ed8", "#fbbf24"], ["carton", 259, 0, 40, 64, "#1d4ed8", "#fbbf24"], ["carton", 302, 0, 40, 64, "#be123c", "#ffe4e6"],
  ["pack", 20, 1, 62, 30, "#0f766e", "#ccfbf1"], ["pack", 22, 1, 58, 26, "#0f766e", "#ccfbf1"], ["pack", 88, 1, 62, 30, "#7c3aed", "#ede9fe"], ["pack", 90, 1, 58, 26, "#7c3aed", "#ede9fe"],
  ["oil", 262, 1, 36, 72, "#eab308", "#166534"], ["oil", 302, 1, 36, 72, "#eab308", "#166534"],
  ["can", 20, 2, 28, 42, "#cbd5e1", "#2563eb"], ["can", 50, 2, 28, 42, "#cbd5e1", "#2563eb"], ["can", 80, 2, 28, 42, "#cbd5e1", "#ea580c"],
  ["carton", 130, 2, 40, 62, "#166534", "#fef9c3"], ["carton", 174, 2, 40, 62, "#166534", "#fef9c3"], ["carton", 214, 2, 40, 56, "#9a3412", "#ffedd5"],
  ["carton", 282, 2, 48, 54, "#1e3a8a", "#e0f2fe"],
];
const floor = (board: number) => 96 + board * 100;

/** Light from the left, shade on the right: what makes a flat shape read as a round or boxed thing. */
function Shade({ x, y, w, h, r }: { x: number; y: number; w: number; h: number; r: number }) {
  return (
    <>
      <rect x={x + w * 0.12} y={y + 3} width={w * 0.13} height={h - 6} rx={w * 0.06} fill="#fff" opacity=".42" />
      <rect x={x + w * 0.72} y={y} width={w * 0.28} height={h} rx={r} fill="#000" opacity=".2" />
    </>
  );
}

export function Good({ kind, x, y, w, h, fill, label }: { kind: Kind; x: number; y: number; w: number; h: number; fill: string; label: string }) {
  const c = x + w / 2;
  if (kind === "juice" || kind === "oil") {
    const neck = kind === "oil" ? 0.2 : 0.24;
    return (
      <>
        <path d={`M${x} ${y + h - 5}V${y + h * neck + 8}q0 -7 ${w * 0.3} -11V${y + 6}h${w * 0.4}v${h * neck - 9}q${w * 0.3} 4 ${w * 0.3} 11V${y + h - 5}q0 5 -5 5H${x + 5}q-5 0 -5 -5Z`} fill={fill} />
        <rect x={c - w * 0.23} y={y} width={w * 0.46} height="8" rx="2" fill={kind === "oil" ? "#b91c1c" : "#f8fafc"} />
        <rect x={x} y={y + h * 0.46} width={w} height={h * 0.34} fill={label} />
        <ellipse cx={c} cy={y + h * 0.6} rx={w * 0.26} ry={h * 0.07} fill={fill} />
        <rect x={x + w * 0.2} y={y + h * 0.71} width={w * 0.6} height="2.5" rx="1" fill={fill} />
        <Shade x={x} y={y + h * neck} w={w} h={h * (1 - neck)} r={4} />
        <text x={c} y={y + h * 0.54} textAnchor="middle" fontSize={w * 0.19} fontWeight="800" fill={fill}>WORKZAP</text>
      </>
    );
  }
  if (kind === "jar" || kind === "can") {
    const lid = kind === "jar" ? 8 : 4;
    return (
      <>
        <rect x={x} y={y + lid - 2} width={w} height={h - lid + 2} rx={kind === "jar" ? 9 : 4} fill={fill} />
        <rect x={x + (kind === "jar" ? 3 : -1)} y={y} width={w - (kind === "jar" ? 6 : -2)} height={lid} rx="2.5" fill={kind === "jar" ? "#475569" : "#94a3b8"} />
        <rect x={x} y={y + h * 0.36} width={w} height={h * 0.42} fill={label} />
        <circle cx={c} cy={y + h * 0.53} r={w * 0.15} fill={fill} />
        <rect x={x + w * 0.2} y={y + h * 0.68} width={w * 0.6} height="2.5" rx="1" fill={fill} />
        <Shade x={x} y={y + lid} w={w} h={h - lid - 2} r={4} />
      </>
    );
  }
  if (kind === "carton") {
    return (
      <>
        <path d={`M${x + 4} ${y}H${x + w}l-4 5H${x}Z`} fill={fill} />
        <path d={`M${x + 4} ${y}H${x + w}l-4 5H${x}Z`} fill="#fff" opacity=".35" />
        <rect x={x} y={y + 5} width={w} height={h - 5} rx="2" fill={fill} />
        <path d={`M${x} ${y + h * 0.5}q${w / 2} ${-h * 0.22} ${w} 0v${h * 0.22}q${-w / 2} ${h * 0.14} ${-w} 0Z`} fill={label} />
        <circle cx={c} cy={y + h * 0.28} r={w * 0.17} fill={label} />
        <rect x={x + w * 0.18} y={y + h * 0.82} width={w * 0.5} height="3" rx="1.5" fill="#fff" opacity=".75" />
        <Shade x={x} y={y + 5} w={w} h={h - 5} r={2} />
        <text x={c} y={y + h * 0.56} textAnchor="middle" fontSize={w * 0.17} fontWeight="800" fill={fill}>WORKZAP</text>
      </>
    );
  }
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} />
      <rect x={x + w * 0.16} y={y + h * 0.24} width={w * 0.68} height={h * 0.52} rx={h * 0.26} fill={label} />
      <rect x={x + w * 0.3} y={y + h * 0.45} width={w * 0.4} height="3" rx="1.5" fill={fill} />
      <path d={`M${x + 5} ${y + 2}v${h - 4}M${x + w - 5} ${y + 2}v${h - 4}`} stroke="#000" strokeOpacity=".18" strokeWidth="2" />
    </>
  );
}

export function Shelf() {
  return (
    <svg viewBox="0 0 360 320" role="img" aria-label="A stocked shop shelf">
      <rect width="360" height="320" fill="#efe7da" />
      {[0, 1, 2].map((b) => <rect key={b} x="0" y={floor(b) - 88} width="360" height="22" fill="#000" opacity=".06" />)}
      {GOODS.map(([kind, x, board, w, h, fill, label], i) => {
        // the middle board's packs are stacked two high; the last carton is pushed out of line
        const lift = board === 1 && kind === "pack" && i % 2 === 0 ? 31 : 0;
        return (
          <g key={i} transform={i === GOODS.length - 1 ? `rotate(13 ${x + w / 2} ${floor(board)})` : undefined}>
            <ellipse cx={x + w / 2 + 3} cy={floor(board) - lift} rx={w * 0.56} ry="3" fill="#000" opacity=".22" />
            <Good kind={kind} x={x} y={floor(board) - h - lift} w={w} h={h} fill={fill} label={label} />
          </g>
        );
      })}
      {[0, 1, 2].map((b) => (
        <g key={b}>
          <rect x="6" y={floor(b)} width="348" height="7" fill="#b98a5a" />
          <rect x="6" y={floor(b) + 7} width="348" height="6" fill="#8a6038" />
          <rect x="6" y={floor(b) + 13} width="348" height="7" fill="#000" opacity=".1" />
        </g>
      ))}
      {[[40, 0], [136, 0], [242, 0], [40, 1], [280, 1], [146, 2], [218, 2]].map(([x, b]) => (
        <g key={`${x}-${b}`}>
          <rect x={x} y={floor(b) + 8} width="34" height="13" rx="2.5" fill="#fde047" />
          <path d={`M${x + 5} ${floor(b) + 13}h16M${x + 5} ${floor(b) + 17}h24`} stroke="#713f12" strokeWidth="1.6" />
        </g>
      ))}
    </svg>
  );
}
