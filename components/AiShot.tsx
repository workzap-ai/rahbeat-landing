import { asset } from "@/lib/asset";

// The photo and the AI reading, laid out with the app's own words. The score and remarks are an example.
const SEEN = [["ok", "Well filled"], ["ok", "Neat and tidy"], ["fix", "No price tags"], ["fix", "Empty space"]];

export function AiShot({ step }: { step: "camera" | "result" }) {
  const photo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset("/story/shelf-wide.webp")} alt="A photo of a shop shelf with one empty space" width={1376} height={768} />
  );
  if (step === "camera") {
    return (
      <div className="aishot camera">
        <b className="title">Take a clear photo</b>
        <div className="view">{photo}<i className="corners" /></div>
        <span className="take">Take photo</span>
        <i className="white" />
      </div>
    );
  }
  return (
    <div className="aishot result">
      <b className="title">Sana Traders</b>
      <div className="view">{photo}<i className="sweep" /><i className="box ok" /><i className="box fix" /></div>
      <div className="card">
        <p><b>AI check: Shelf</b><em>74 out of 100</em></p>
        <ul>{SEEN.map(([mood, text], i) => <li key={text} className={mood} style={{ "--i": i } as React.CSSProperties}>{text}</li>)}</ul>
        <small>Read by AI. Please check it yourself. Example.</small>
      </div>
    </div>
  );
}
