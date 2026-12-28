import { asset } from "@/lib/asset";
import { Clip, CLIPS } from "./Clip";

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
    </span>
  );
}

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

