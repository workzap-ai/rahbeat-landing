
// The app's photo screens, with what its AI reads: brand names, price tags, tidiness and gaps on a shelf,
// and the two amounts on a cheque. The figures are an example, and a person always checks them.
// A display with nothing on it that belongs to one trade: plain blocks on three boards, small tags under them,
// one empty place and one block out of line. That is what the reading looks for in any shop.
const BLOCKS: [number, number, number, number, string][] = [
  // x, board, width, height, colour
  [22, 0, 46, 66, "#1d4ed8"], [74, 0, 46, 66, "#1d4ed8"], [132, 0, 34, 52, "#86a9e0"], [172, 0, 34, 52, "#86a9e0"], [220, 0, 56, 60, "#bbd4f6"], [284, 0, 56, 60, "#bbd4f6"],
  [22, 1, 60, 48, "#86a9e0"], [90, 1, 60, 48, "#86a9e0"], [266, 1, 34, 70, "#1d4ed8"], [306, 1, 34, 70, "#1d4ed8"],
  [22, 2, 40, 58, "#bbd4f6"], [68, 2, 40, 58, "#bbd4f6"], [132, 2, 52, 62, "#2e4a7d"], [204, 2, 52, 62, "#2e4a7d"], [286, 2, 54, 46, "#86a9e0"],
];
const floor = (board: number) => 96 + board * 100;

const display = (
  <svg viewBox="0 0 360 320" role="img" aria-label="A photo of a shop display">
    <rect width="360" height="320" fill="#f7fafe" />
    {[0, 1, 2].map((b) => <rect key={b} x="10" y={floor(b)} width="340" height="8" rx="4" fill="#0c1b33" />)}
    {BLOCKS.map(([x, board, w, h, color], i) => (
      <g key={i} transform={i === 13 ? `rotate(14 ${x + w / 2} ${floor(board)})` : undefined}>
        <rect x={x} y={floor(board) - h} width={w} height={h} rx="7" fill={color} />
        <rect x={x + 7} y={floor(board) - h * 0.62} width={w - 14} height={h * 0.26} rx="3" fill="#fff" opacity=".8" />
      </g>
    ))}
    {[[40, 0], [136, 0], [242, 0], [40, 1], [280, 1], [146, 2], [218, 2]].map(([x, b]) => <rect key={`${x}-${b}`} x={x} y={floor(b) + 12} width="34" height="11" rx="4" fill="#ffd98a" />)}
  </svg>
);

// what the reading marks on the picture: label, left, top, width, height in percent
const MARKS: [string, string, number, number, number, number][] = [
  ["ok", "Brand visible", 4, 6, 31, 26],
  ["fix", "Empty space", 43, 38, 28, 24],
  ["fix", "Not tidy", 55, 68, 20, 24],
  ["fix", "No price tag", 4, 92, 27, 7],
];

const SEEN = [["ok", "Brand is visible"], ["fix", "A price tag is missing"], ["fix", "Empty space on a board"], ["fix", "Not tidy: one item out of line"]];

export function AiShot({ step }: { step: "camera" | "shelf" | "cheque" }) {
  if (step === "camera") {
    return (
      <div className="aishot camera">
        <b className="title">Take a clear photo</b>
        <div className="view">{display}<i className="corners" /></div>
        <span className="take">Take photo</span>
        <span className="kept">{display}<b>Saved with the visit</b></span>
        <i className="white" />
      </div>
    );
  }
  if (step === "shelf") {
    return (
      <div className="aishot">
        <b className="title">Sana Traders</b>
        <div className="view">
          {display}
          {MARKS.map(([mood, label, left, top, width, height], i) => <i key={label} className={`mark ${mood}`} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%`, "--i": i } as React.CSSProperties}><b>{label}</b></i>)}
          <i className="sweep" />
        </div>
        <div className="card">
          <p><b>AI check: Shelf</b><em>74 out of 100</em></p>
          <ul>{SEEN.map(([mood, text], i) => <li key={text} className={mood} style={{ "--i": i } as React.CSSProperties}>{text}</li>)}</ul>
          <small>Read by AI. Please check it yourself. Example.</small>
        </div>
      </div>
    );
  }
  return (
    <div className="aishot">
      <b className="title">Cheque photo</b>
      <div className="view paper">
        <span>SAMPLE BANK</span>
        <p>Pay <b>Sample Distribution Co</b></p>
        <p>Rupees <b>twelve thousand five hundred only</b></p>
        <em>12,500</em>
        <i className="sweep" />
      </div>
      <div className="card">
        <p><b>AI reads the cheque</b></p>
        <ul>
          <li className="ok" style={{ "--i": 0 } as React.CSSProperties}>In figures: Rs 12,500</li>
          <li className="ok" style={{ "--i": 1 } as React.CSSProperties}>In words: twelve thousand five hundred</li>
          <li className="ok" style={{ "--i": 2 } as React.CSSProperties}>Both amounts match</li>
        </ul>
        <small>Read by AI. Please check it yourself. Example.</small>
      </div>
      <span className="saved">Payment saved: Rs 12,500</span>
    </div>
  );
}
