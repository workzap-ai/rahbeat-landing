import { asset } from "@/lib/asset";

// The app's photo screens, with what its AI reads: brand names, price tags, tidiness and gaps on a shelf,
// and the two amounts on a cheque. The figures are an example, and a person always checks them.
/* eslint-disable @next/next/no-img-element */
const shelf = <img src={asset("/story/shelf2.webp")} alt="A photo of a shop shelf with branded goods and price tags" width={748} height={720} />;

const SEEN = [["ok", "Brand names can be read"], ["fix", "Price tags missing on one shelf"], ["fix", "Empty space on a shelf"], ["fix", "Not clean: a jar has spilled"]];

export function AiShot({ step }: { step: "camera" | "shelf" | "cheque" }) {
  if (step === "camera") {
    return (
      <div className="aishot camera">
        <b className="title">Take a clear photo</b>
        <div className="view">{shelf}<i className="corners" /></div>
        <span className="take">Take photo</span>
        <i className="white" />
      </div>
    );
  }
  if (step === "shelf") {
    return (
      <div className="aishot">
        <b className="title">Sana Traders</b>
        <div className="view">{shelf}<i className="sweep" /></div>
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
