import { Shelf } from "./Shelf";

// The app's photo screens, with what its AI reads: brand names, price tags, tidiness and gaps on a shelf,
// and the two amounts on a cheque. The figures are an example, and a person always checks them.
const display = <Shelf />;

// what the reading marks on the picture: label, left, top, width, height in percent
const MARKS: [string, string, number, number, number, number][] = [
  ["ok", "Brand visible", 4, 6, 31, 26],
  ["fix", "Empty space", 43, 38, 28, 24],
  ["fix", "Not tidy", 55, 68, 20, 24],
  ["fix", "No price tag", 4, 92, 27, 7],
];

const SEEN = [["ok", "Brand is visible"], ["fix", "A price tag is missing"], ["fix", "Empty space on a board"], ["fix", "Not tidy: one item out of line"]];

export function AiShot({ step }: { step: "camera" | "shelf" | "cheque" | "report" }) {
  if (step === "report") {
    return (
      <div className="aishot report">
        <b className="title">How did the visit go?</b>
        <p className="rp-shop">Sana Traders</p>
        <ul className="choices">
          {["I met the shop", "Shop was closed", "Owner not there", "Not let in", "Could not reach"].map((c, i) => <li key={c} style={{ "--i": i } as React.CSSProperties}>{c}</li>)}
        </ul>
        <div className="note"><small>Note for your manager (optional)</small><span>Wants delivery on Friday.</span></div>
        <span className="send">Send report and check out</span>
        <span className="rp-sent"><i />Report sent</span>
      </div>
    );
  }
  if (step === "camera") {
    return (
      <div className="aishot camera">
        <p className="cam-brand"><b>rehbar</b><small>by Workzap</small></p>
        <b className="title">Take a clear photo</b>
        <div className="cam-stage">
          {/* the app's own strokes: corners, the tap, the flash, the reading line and what it finds */}
          <div className="view">
            {display}
            <i className="corners" /><i className="spot" />
            <i className="scanline" />
            <i className="ck a">✓</i><i className="ck b">✓</i>
            <i className="box" /><i className="underline" />
          </div>
          {/* the picture just taken, on its way into the visit */}
          <span className="fly">{display}</span>
        </div>
        <span className="shoot-btn"><i className="finger" /></span>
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
