import { asset } from "@/lib/asset";

// The story behind the phone, full screen: illustrations made for this page, moved with CSS while the set is "on".
export type SceneKind = "enter" | "shoot" | "read" | "order" | "cheque" | "paid" | "leave" | "board";

const art = (name: string) => asset(`/story/${name}.webp`);
// where on each picture the action is, so a narrow screen shows that part
const FOCUS: Record<SceneKind, number> = { enter: 0.44, shoot: 0.46, read: 0.63, order: 0.5, cheque: 0.5, paid: 0.5, leave: 0.44, board: 0.46 };

/* eslint-disable @next/next/no-img-element */
const Back = ({ name }: { name: string }) => <img className="back" src={art(name)} alt="" width={1376} height={768} />;

/** The salesperson, walking: four drawings shown one after another. */
function Walker({ path }: { path: string }) {
  return (
    <span className={`walker ${path}`}>
      {[0, 1, 2, 3].map((i) => <img key={i} src={art(`walk${i}`)} alt="" width={276} height={600} style={{ "--i": i } as React.CSSProperties} />)}
    </span>
  );
}

/** The truck and the motorcycle, side by side: a big business and a small one. */
const Ride = () => (
  <div className="arrive">
    <img className="a-truck" src={asset("/truck.webp")} alt="" width={760} height={393} />
    <img className="a-bike" src={art("bike")} alt="" width={620} height={522} />
  </div>
);

/** A tall picture of two people, melted into the shop around it. */
const Close = ({ name }: { name: string }) => (
  <>
    <Back name="inside-wide" />
    <img className="close" src={art(name)} alt="" width={720} height={894} />
  </>
);

export function Scene({ kind, sign }: { kind: SceneKind; sign: string }) {
  const street = <><Back name="front-wide" /><b className="sign">{sign}</b></>;
  return (
    <div className={`scene s-${kind}`} style={{ "--fx": FOCUS[kind] } as React.CSSProperties}>
      <div className="canvas">
        {kind === "enter" && (
          <>
            <div className="layer">{street}<Ride /><Walker path="to-door" /></div>
            <div className="layer within"><Back name="inside-wide" /><Walker path="down-aisle" /></div>
          </>
        )}
        {kind === "shoot" && (
          <div className="layer push"><Back name="shelf-wide" /><i className="finder" /><i className="flashed" /></div>
        )}
        {kind === "read" && (
          <div className="layer push">
            <Back name="shelf-wide" />
            <i className="mark ok" style={{ left: "62%", top: "28%", width: "16%", height: "10%" }}><b>Well filled</b></i>
            <i className="mark gap" style={{ left: "60%", top: "63%", width: "18%", height: "11%" }}><b>Empty space</b></i>
            <i className="mark gap" style={{ left: "62%", top: "81%", width: "18%", height: "14%" }}><b>No price tags</b></i>
            <i className="sweep" />
          </div>
        )}
        {kind === "order" && (
          <div className="layer push">
            <Close name="order" />
            {["+ 12 cartons", "+ 6 jars", "+ 4 packs"].map((t, i) => <b key={t} className="item" style={{ "--i": i } as React.CSSProperties}>{t}</b>)}
          </div>
        )}
        {(kind === "cheque" || kind === "paid") && (
          <div className="layer push">
            <Close name="cheque" />
            {kind === "cheque" ? <i className="ring" /> : <i className="tick" />}
          </div>
        )}
        {kind === "leave" && <div className="layer">{street}<Walker path="from-door" /><i className="tick" /></div>}
        {kind === "board" && <div className="layer">{street}<Ride /><Walker path="to-ride" /></div>}
      </div>
    </div>
  );
}
