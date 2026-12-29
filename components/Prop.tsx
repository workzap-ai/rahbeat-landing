// What moves beside the phone while a step is on: goods going into the order, and the shop's cheque going into the app.
// The cheque is drawn like a real one, with an invented bank and account.

export type PropName = "order" | "cheque" | "paid" | "shoot" | "none";

import { ShopShoot } from "./ShopShoot";

export function Cheque() {
  return (
    <span className="bank-cheque">
      <span className="c-bank"><i /><b>SAMPLE BANK</b><small>Saddar Branch, Karachi</small></span>
      <span className="c-date">{"28122026".split("").map((d, i) => <i key={i}>{d}</i>)}</span>
      <span className="c-pay">Pay <em>Sample Distribution Co</em><u>or bearer</u></span>
      <span className="c-words">Rupees <em>Twelve thousand five hundred only</em></span>
      <span className="c-amount">PKR <b>12,500/-</b></span>
      <span className="c-sign"><svg viewBox="0 0 120 40" aria-hidden="true"><path d="M4 30c10-22 20-26 18-8s8-18 16-14-4 26 8 16 14-20 20-10-2 14 12 6 22-12 38-10" /></svg><small>Authorised signature</small></span>
      <span className="c-micr">⑈004271⑈ 0520193⑆ 000123456789⑈</span>
    </span>
  );
}

export function Prop({ name }: { name: PropName }) {
  if (name === "shoot") return <ShopShoot />;
  if (name === "order") {
    return (
      <span className="prop picks" aria-hidden="true">
        {["12 cartons", "6 jars", "4 packs"].map((t, i) => <b key={t} style={{ "--i": i } as React.CSSProperties}>+ {t}</b>)}
      </span>
    );
  }
  if (name === "cheque" || name === "paid") {
    return <span className={`prop slip to-${name}`} aria-hidden="true"><Cheque /></span>;
  }
  return null;
}
