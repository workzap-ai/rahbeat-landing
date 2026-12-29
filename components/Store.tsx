import { asset } from "@/lib/asset";

// The shop on the right of the road, opened up so the visit can be followed inside it. It plays while its stop is on.
export type Act = "arrive" | "photo" | "ai" | "order" | "cheque" | "saved" | "leave";

const art = (name: string) => asset(`/story/${name}.webp`);
/* eslint-disable @next/next/no-img-element */

/** The salesperson on foot: seventeen drawings, sixteen of a step and one standing. */
const Man = () => <i className="man" style={{ backgroundImage: `url(${art("walk")})` }} />;

/** The truck and the motorcycle parked at the door: either one brings the salesperson. */
const Parked = () => (
  <div className="parked">
    <img className="p-truck" src={asset("/truck.webp")} alt="" width={760} height={393} />
    <img className="p-bike" src={art("bike")} alt="" width={620} height={522} />
  </div>
);

/** The closed front of the shop, with its door in the middle. */
const Front = () => (
  <div className="front">
    <span className="pane"><i /><i /><i /></span>
    <span className="door"><i /></span>
    <span className="pane"><i /><i /><i /></span>
  </div>
);

/** What is inside, seen on the way in: shelves and a counter, in the page's own blues. */
const Room = () => (
  <div className="room">
    <span className="rack" />
    <span className="rack" />
    <span className="counter" />
  </div>
);

const MARKS: [string, string, number, number, number, number][] = [
  // kind, label, left, top, width, height (percent of the shelf picture)
  ["ok", "Brand names read", 3, 6, 30, 18],
  ["ok", "Price tag seen", 16, 72, 15, 7],
  ["fix", "Empty space", 35, 53, 30, 19],
  ["fix", "No price tag", 4, 95, 27, 5],
  ["fix", "Not clean: spill", 46, 80, 24, 16],
];

export function Store({ act, sign }: { act: Act; sign: string }) {
  const shelf = <img className="shelf" src={art("shelf2")} alt="" width={748} height={720} />;
  return (
    <div className={`store a-${act}`} aria-hidden="true">
      <b className="store-sign">{sign}</b>
      <span className="store-awning" />
      <div className="store-body">
        {act === "arrive" && <><Room /><Front /><Parked /><Man /></>}
        {act === "leave" && <><Room /><Front /><Parked /><Man /></>}
        {act === "photo" && (
          <>
            {shelf}
            <Man />
            <img className="shooter" src={art("shoot")} alt="" width={207} height={612} />
            <i className="finder" />
            <i className="flashed" />
          </>
        )}
        {act === "ai" && (
          <div className="read">
            {shelf}
            {MARKS.map(([kind, label, left, top, width, height], i) => (
              <i key={label} className={`mark ${kind}`} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%`, "--i": i } as React.CSSProperties}><b>{label}</b></i>
            ))}
            <i className="sweep" />
          </div>
        )}
        {act === "order" && (
          <>
            <img className="people" src={art("order")} alt="" width={720} height={894} />
            {["+ 12 cartons", "+ 6 jars", "+ 4 packs"].map((t, i) => <b key={t} className="item" style={{ "--i": i } as React.CSSProperties}>{t}</b>)}
          </>
        )}
        {(act === "cheque" || act === "saved") && (
          <>
            <img className="people" src={art("cheque")} alt="" width={720} height={894} />
            {act === "cheque" ? <><i className="ring" /><b className="note-tag">Cheque from the shopkeeper</b></> : <><i className="snap" /><b className="note-tag">Photo of the cheque</b></>}
          </>
        )}
      </div>
    </div>
  );
}
