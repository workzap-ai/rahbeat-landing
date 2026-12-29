// The story's own drawings, in the page's flat style: a jointed person, a motorcycle and a shop shelf.
// A person stands with the feet at 0,0, faces right and is about 390 tall. Each joint turns about its own 0,0.

const INK = "#0c1b33", SKIN = "#d79a6c", SHOE = "#16233f";

type Look = { shirt: string; trousers: string; hair: string; beard?: string; vest?: string; tie?: boolean };
export const SALES: Look = { shirt: "#ffffff", trousers: "#1b2a4a", hair: "#16131a", beard: "#241d22", tie: true };
export const KEEPER: Look = { shirt: "#a9c6f5", trousers: "#4a5a7a", hair: "#c9ced8", beard: "#dfe3ea", vest: "#2e4a7d" };

const limb = (d: string, color: string, width: number) => <path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" />;

function Leg({ side, look }: { side: "f" | "b"; look: Look }) {
  return (
    <g transform="translate(0 -188)">
      <g className={`thigh-${side}`}>
        {limb("M0 0V88", look.trousers, 38)}
        <g transform="translate(0 90)">
          <g className={`shin-${side}`}>
            {limb("M0 0V84", look.trousers, 30)}
            <path d="M-15 80h24q24 3 26 18h-50z" fill={SHOE} />
          </g>
        </g>
      </g>
    </g>
  );
}

function Arm({ side, look, hold }: { side: "f" | "b"; look: Look; hold?: React.ReactNode }) {
  return (
    <g transform="translate(0 -300)">
      <g className={`arm-${side}`}>
        {limb("M0 0V64", look.shirt, 27)}
        <g transform="translate(0 66)">
          <g className={`fore-${side}`}>
            {limb("M0 0V34", look.shirt, 22)}
            {limb("M0 34V56", SKIN, 17)}
            <circle cy="62" r="11" fill={SKIN} />
            {hold}
          </g>
        </g>
      </g>
    </g>
  );
}

export function Person({ look = SALES, className, phone, cheque, helmet }: { look?: Look; className?: string; phone?: boolean; cheque?: boolean; helmet?: boolean }) {
  return (
    <g className={className}>
      <g className="body">
        <g opacity=".82"><Arm side="b" look={look} /></g>
        <g opacity=".85"><Leg side="b" look={look} /></g>
        <Leg side="f" look={look} />
        {/* torso */}
        <path d="M-30-312q30-16 58 0 10 6 9 24l-8 92q-28 9-58 0l-9-92q-2-18 8-24z" fill={look.shirt} stroke="#c3d3ee" strokeWidth="2" />
        {look.vest && <path d="M-32-305l22-6 8 40 4 70q-18 3-30-2l-9-88zM30-305l-18-6-6 46 0 64q14 2 24-2l6-88z" fill={look.vest} />}
        {look.tie && <path d="M5-312l12 2-4 72-8 9-6-10z" fill="#1d4ed8" />}
        <path d="M-32-201q30 8 61 0l1 14q-30 10-63 0z" fill={INK} />
        {/* head */}
        <g className="head">
          <path d="M-8-336h20v26q-10 8-20 0z" fill={SKIN} />
          <ellipse cx="4" cy="-357" rx="27" ry="31" fill={SKIN} />
          {look.beard && <path d="M-14-350q4 14 20 12 4-8 24-6 2 20-6 30-14 14-30 2-10-12-8-38z" fill={look.beard} />}
          <path d="M22-342q6 2 9-1" stroke="#8d4f3d" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="19" cy="-362" r="3.4" fill={INK} />
          <path d="M13-372q8-4 15 0" stroke={look.hair} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M30-360q8 12-1 13" fill={SKIN} stroke="#b97d54" strokeWidth="2" />
          <path d="M-25-353q-8-44 30-44 30 0 29 27-12-9-27-10-6 12-18 13l-3 20q-9 2-11-6z" fill={look.hair} />
          <circle cx="-9" cy="-354" r="7" fill={SKIN} />
          {helmet && <g className="helmet"><path d="M-33-355q-4-52 38-52 36 0 34 36l-20-4q-18 2-24 24l-26 6z" fill="#1d4ed8" /><path d="M-31-361h24" stroke="#bbd4f6" strokeWidth="6" /></g>}
        </g>
        <Arm
          side="f"
          look={look}
          hold={<>
            {phone && <g className="phone" transform="translate(4 62) rotate(-8)"><rect x="-9" y="-26" width="20" height="38" rx="5" fill={INK} /><rect x="-6" y="-22" width="14" height="29" rx="2" fill="#7fb0ff" /></g>}
            {cheque && <g className="cheque" transform="translate(6 66)"><rect x="-4" y="-18" width="66" height="34" rx="4" fill="#f2fbf6" stroke="#178a5b" strokeWidth="3" /><path d="M4-7h40M4 2h28" stroke="#7aa892" strokeWidth="3" /></g>}
          </>}
        />
      </g>
    </g>
  );
}

const Wheel = ({ x }: { x: number }) => (
  <g transform={`translate(${x} -46)`}>
    <circle r="46" fill={INK} />
    <circle r="31" fill="#dbe5f4" />
    <g className="spoke">{[0, 45, 90, 135].map((a) => <path key={a} d="M-30 0H30" stroke="#5b6b88" strokeWidth="4" transform={`rotate(${a})`} />)}</g>
    <circle r="8" fill={INK} />
  </g>
);

/** A delivery motorcycle. The wheels stand on 0,0 and it faces right. */
export function Bike({ children }: { children?: React.ReactNode }) {
  return (
    <g>
      <Wheel x={-105} />
      <Wheel x={105} />
      <path d="M-105-46L-48-108H30L60-60H-20z" fill="#2e4a7d" />
      <rect x="-28" y="-92" width="66" height="44" rx="12" fill="#5b6b88" />
      <path d="M-62-118h78q18 0 14 16h-92z" fill={INK} />
      <path d="M8-108q22-34 62-28l16 24-30 36z" fill="#1d4ed8" />
      <path d="M105-46L70-150l-24-6" stroke="#16233f" strokeWidth="12" strokeLinecap="round" fill="none" />
      <circle cx="82" cy="-128" r="13" fill="#ffd98a" />
      <path d="M-100-58h66" stroke="#9aa8c4" strokeWidth="12" strokeLinecap="round" />
      <g><rect x="-176" y="-204" width="104" height="92" rx="12" fill="#fff" stroke="#1d4ed8" strokeWidth="6" /><path d="M-170-170h92" stroke="#bbd4f6" strokeWidth="14" /></g>
      {children}
    </g>
  );
}

const BRANDS: [string, string, "box" | "bottle" | "jar" | "bag"][] = [
  ["NOOR", "#157a52", "box"], ["Sunbite", "#e8611c", "box"], ["Aabshar", "#bfe0fb", "bottle"],
  ["Aam Ras", "#f7a600", "bottle"], ["Sorra", "#c4161c", "bottle"], ["Ghar", "#c67a2b", "jar"],
  ["Gulab", "#8e2457", "bag"], ["", "", "bag"], ["Kiran", "#f5cf12", "bottle"],
  ["SAFA", "#1f57c3", "box"], ["Ghar", "#8a4b1f", "jar"], ["Meetha", "#5b3192", "box"],
];

function Item({ name, color, kind }: { name: string; color: string; kind: string }) {
  const dark = color === "#bfe0fb" || color === "#f5cf12" || color === "#f7a600";
  return (
    <g>
      {kind === "box" && <rect x="3" y="-108" width="50" height="108" rx="5" fill={color} />}
      {kind === "bottle" && <path d="M19-118h18v20q17 10 17 28v64q0 6-6 6H8q-6 0-6-6v-64q0-18 17-28z" fill={color} />}
      {kind === "jar" && <><rect x="10" y="-92" width="36" height="14" rx="4" fill="#c99a3a" /><rect x="4" y="-78" width="48" height="78" rx="14" fill={color} /></>}
      {kind === "bag" && <path d="M10-104h36l8 104H2z" fill={color} />}
      <rect x="6" y="-66" width="44" height="26" rx="4" fill="#fff" opacity=".92" />
      <text x="28" y="-48" textAnchor="middle" fontSize={name.length > 5 ? 11 : 14} fontWeight="700" fill={dark ? INK : color}>{name}</text>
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
      <rect width="720" height="640" rx="18" fill="#2e4a7d" />
      <rect x="16" y="16" width="688" height="608" rx="8" fill="#e4eefb" />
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
          <rect x="16" y="0" width="688" height="16" fill="#2e4a7d" />
          {[0, 1, 2].map((set) => (BRANDS[row * 3 + set][0] && !(row === 3 && set === 0) ? (
            <g key={set} transform={`translate(${96 + set * 226} 2)`}><rect width="74" height="22" rx="4" fill="#ffd98a" /><text x="37" y="16" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Rs {[480, 260, 90, 420, 310, 210, 1450, 0, 1900, 220, 180, 120][row * 3 + set]}</text></g>
          ) : null))}
        </g>
      ))}
    </g>
  );
}
