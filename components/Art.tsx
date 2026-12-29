// The shop shelf the story photographs: plain goods with no brand names, shaded so they look solid.

const INK = "#0c1b33";

const BRANDS: [string, string, "box" | "bottle" | "jar" | "bag"][] = [
  ["NOOR", "#157a52", "box"], ["Sunbite", "#e8611c", "box"], ["Aabshar", "#bfe0fb", "bottle"],
  ["Aam Ras", "#f7a600", "bottle"], ["Sorra", "#c4161c", "bottle"], ["Ghar", "#c67a2b", "jar"],
  ["Gulab", "#8e2457", "bag"], ["", "", "bag"], ["Kiran", "#f5cf12", "bottle"],
  ["SAFA", "#1f57c3", "box"], ["Ghar", "#8a4b1f", "jar"], ["Meetha", "#5b3192", "box"],
];

/** Light from the left: a soft shine, a darker far side, a shadow on the board. */
function Item({ name, color, kind }: { name: string; color: string; kind: string }) {
  const dark = color === "#bfe0fb" || color === "#f5cf12" || color === "#f7a600";
  const shape =
    kind === "box" ? "M3-108h50v108H3z" :
    kind === "bottle" ? "M19-112h18v14q17 10 17 28v64q0 6-6 6H8q-6 0-6-6v-64q0-18 17-28z" :
    kind === "jar" ? "M16-80h24q12 4 12 18v52q0 10-10 10H14q-10 0-10-10v-52q0-14 12-18z" :
    "M12-104l8 7 8-7 8 7 8-7 10 100q-24 8-52 0z";
  return (
    <g>
      <ellipse cx="30" cy="1" rx="30" ry="6" fill="#3a2410" opacity=".45" />
      <path d={shape} fill={color} />
      <path d={shape} fill="url(#solid)" />
      {kind === "box" && <><path d="M3-108l7-8h50l-7 8z" fill={color} /><path d="M3-108l7-8h50l-7 8z" fill="#fff" opacity=".35" /><path d="M53-108l7-8v108l-7 8z" fill={color} /><path d="M53-108l7-8v108l-7 8z" fill="#000" opacity=".35" /></>}
      {kind === "bottle" && <><rect x="17" y="-124" width="22" height="13" rx="3" fill={dark ? "#1f57c3" : "#f2f4f8"} /><rect x="17" y="-124" width="22" height="13" rx="3" fill="url(#solid)" /></>}
      {kind === "jar" && <><rect x="10" y="-94" width="36" height="15" rx="4" fill="#d6a53f" /><rect x="10" y="-94" width="36" height="15" rx="4" fill="url(#solid)" /></>}
      <rect x="5" y="-68" width="46" height="32" rx="3" fill="#fffdf6" />
      <path d="M5-44q23-10 46 0v8H5z" fill={color} opacity=".85" />
      <path d="M13-58h30M18-50h20" stroke={dark ? INK : color} strokeWidth="3.5" strokeLinecap="round" opacity=".7" />
      <rect x="5" y="-68" width="46" height="32" rx="3" fill="url(#solid)" opacity=".5" />
      <path d={kind === "bag" ? "M14-90l-3 76" : "M10-64v52"} stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".55" />
    </g>
  );
}

/**
 * A shelf unit, 720 by 640, holding goods of invented brands. It is deliberately not perfect:
 * one empty space, one stretch without price tags and one jar tipped over, which is what the AI marks.
 */
export function ShelfArt() {
  return (
    <g>
      <defs>
        <linearGradient id="solid" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".22" />
          <stop offset=".22" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".38" />
        </linearGradient>
        <linearGradient id="deep" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a1a0c" />
          <stop offset=".45" stopColor="#6d4a28" />
          <stop offset="1" stopColor="#a87947" />
        </linearGradient>
        <linearGradient id="wood" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e3b579" />
          <stop offset=".35" stopColor="#b9844a" />
          <stop offset="1" stopColor="#6a4522" />
        </linearGradient>
      </defs>
      <rect width="720" height="640" rx="14" fill="url(#wood)" />
      {[0, 1, 2, 3].map((r) => <rect key={r} x="16" y={16 + r * 152} width="688" height="136" fill="url(#deep)" />)}
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(0 ${150 + row * 152})`}>
          {[0, 1, 2].map((set) => {
            const [name, color, kind] = BRANDS[row * 3 + set];
            if (!name) return null;
            const spill = row === 3 && set === 1;
            return (
              <g key={set} transform={`translate(${30 + set * 226} 0)`}>
                {[0, 1, 2, 3].map((i) => (
                  <g key={i} transform={`translate(${i * 52} 0)${spill && i === 2 ? " rotate(84 40 -10)" : ""}`}><Item name={name} color={color} kind={kind} /></g>
                ))}
                {spill && <path d="M112 2q30-16 74-4 18 8-6 9H112z" fill="#c4161c" opacity=".75" />}
              </g>
            );
          })}
          <rect x="10" y="0" width="700" height="18" rx="2" fill="url(#wood)" />
          <rect x="10" y="0" width="700" height="3" fill="#fff" opacity=".35" />
          <rect x="16" y="18" width="688" height="9" fill="#000" opacity=".35" />
          {[0, 1, 2].map((set) => (BRANDS[row * 3 + set][0] && !(row === 3 && set === 0) ? (
            <g key={set} transform={`translate(${96 + set * 226} 2)`}><rect width="74" height="22" rx="4" fill="#ffd98a" /><text x="37" y="16" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Rs {[480, 260, 90, 420, 310, 210, 1450, 0, 1900, 220, 180, 120][row * 3 + set]}</text></g>
          ) : null))}
        </g>
      ))}
    </g>
  );
}
