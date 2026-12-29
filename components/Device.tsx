import { asset } from "@/lib/asset";
import { Clip, CLIPS } from "./Clip";
import { Good } from "./Shelf";

// Product pictures for the order screen, over the three empty picture places: kind, contents and label colour.
const PRODUCTS = [["juice", "#f59e0b", "#14532d"], ["juice", "#bef264", "#fefce8"], ["oil", "#dc2626", "#fef2f2"]] as const;

export type Os = "ios" | "droid";

export function Screen({ shot, alt, className }: { shot: string; alt: string; className?: string }) {
  if (CLIPS.includes(shot)) return <Clip name={shot} alt={alt} className={className} />;
  // Travel is the app's own Google Maps guidance, shown as it moves along
  const files = shot === "travel" ? ["nav-1", "nav-2", "nav-3"] : [shot.startsWith("or-") ? shot : `scr-${shot}`];
  return (
    <span className={`screen-img ${shot}${shot.startsWith("or-") ? " warm-screen" : ""}${className ? ` ${className}` : ""}`}>
      {files.map((f, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={f} src={asset(`/shots/${f}.webp`)} width={360} height={760} alt={i ? "" : alt} />
      ))}
      {shot === "order" && <span className="qty" aria-hidden="true"><span>{Array.from({ length: 12 }, (_, i) => <b key={i}>{i + 1}</b>)}</span></span>}
      {shot === "visit" && [10.5, 22.6, 34.4, 46].map((top, i) => <i className="pick-row" key={top} style={{ top: `${top}%`, "--i": i } as React.CSSProperties} aria-hidden="true" />)}
      {TAPS[shot]?.map(([x, y], i) => <i className="tap" key={i} style={{ left: `${x}%`, top: `${y}%`, "--i": i, "--last": TAPS[shot].length - 1 } as React.CSSProperties} aria-hidden="true" />)}
      {shot === "order" && PRODUCTS.map(([kind, fill, label], i) => (
        <span className="pimg" key={i} style={{ top: `${28.2 + i * 21.55}%`, "--i": i } as React.CSSProperties} aria-hidden="true">
          <svg viewBox="0 0 80 80"><ellipse cx="40" cy="73" rx="17" ry="3" fill="#0c1b33" opacity=".18" /><Good kind={kind} x={27} y={7} w={26} h={66} fill={fill} label={label} /></svg>
        </span>
      ))}
    </span>
  );
}

// Where a finger goes on each still screen (percent across, percent down), in the order it taps them.
const TAPS: Record<string, [number, number][]> = {
  start: [[50, 94.5]], home: [[74, 58.5]], visit: [[50, 94.5]], order: [[75.4, 40.3], [50, 94.5]], cheque: [[50, 94.5]],
};

/** A phone frame: iPhone (island) or Android (camera hole), with its status bar. */
export function Device({ os, children }: { os: Os; children: React.ReactNode }) {
  return (
    <div className={`device ${os}`}>
      <div className="body">
        <div className="status" aria-hidden="true"><b>{os === "ios" ? "9:41" : "12:30"}</b><i /><em /></div>
        <div className="glass">{children}</div>
      </div>
    </div>
  );
}

