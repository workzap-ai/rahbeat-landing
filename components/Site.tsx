"use client";

import { useEffect, useRef, useState } from "react";
import { MODULES, TRADES, rs, type Module, type Trade } from "@/lib/trades";
import { DemoForm } from "./DemoForm";
import { Rahbeat, Workzap } from "./Logo";
import { Screens } from "./Screens";
import { HeroArt } from "./Hero";
import { useMotion } from "@/lib/motion";

type Step = { kind: "in" | Module | "report"; title: string; hint: string; button: string; log: string };
type Entry = { time: string; text: string; place: string };

function stepsFor(trade: Trade, on: Record<Module, boolean>, stop: Trade["stops"][number]): Step[] {
  const [, , order, due] = stop;
  return [
    { kind: "in", title: "You are here", hint: "Location is read once, at the door.", button: "Check in", log: "Checked in" },
    ...(on.photo ? [{ kind: "photo", title: "Take a photo", hint: "Saved with the time and place.", button: "Take photo", log: "Photo saved" } as Step] : []),
    ...(on.order && order ? [{ kind: "order", title: rs(order), hint: "The order, ready to send.", button: "Send order", log: `Order ${rs(order)}` } as Step] : []),
    ...(on.payment && due ? [{ kind: "payment", title: rs(due), hint: "Money received at this stop.", button: "Record payment", log: `Collected ${rs(due)}` } as Step] : []),
    { kind: "report", title: trade.report, hint: "A few words, then leave.", button: "Send and check out", log: `${trade.report} sent` },
  ];
}

const ICONS: Record<Step["kind"], string> = {
  in: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  photo: "M4 8h4l2-3h4l2 3h4v11H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  order: "M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2",
  payment: "M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  report: "M6 3h9l3 3v15H6zM9 10h6M9 14h6",
};
const Icon = ({ kind }: { kind: Step["kind"] }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[kind]} /></svg>
);

function Gauge({ done, of }: { done: number; of: number }) {
  return (
    <svg className="gauge" viewBox="0 0 280 164" role="img" aria-label={`${done} of ${of} visits done`}>
      <path d="M24 146A116 116 0 0 1 256 146" />
      <path className="fill" d="M24 146A116 116 0 0 1 256 146" pathLength={100} style={{ strokeDasharray: `${(done / of) * 100} 100`, opacity: done ? 1 : 0 }} />
      <text x="140" y="122" className="num">{done}<tspan>/{of}</tspan></text>
      <text x="140" y="150" className="cap">visits done</text>
    </svg>
  );
}

export function Site() {
  const [trade, setTrade] = useState(TRADES[0]);
  const [on, setOn] = useState(TRADES[0].modules);
  const [at, setAt] = useState({ stop: 0, step: 0 });
  const [log, setLog] = useState<Entry[]>([]);

  const [auto, setAuto] = useState(true);
  const motion = useMotion();
  const [seen, setSeen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  const restart = () => { setAt({ stop: 0, step: 0 }); setLog([]); };
  const pick = (t: Trade) => { setTrade(t); setOn(t.modules); restart(); };

  const finished = at.stop >= trade.stops.length;
  const stop = trade.stops[Math.min(at.stop, trade.stops.length - 1)];
  const steps = stepsFor(trade, on, stop);
  const step = steps[Math.min(at.step, steps.length - 1)];
  const sum = (word: string) => log.reduce((s, e) => (e.text.startsWith(word) ? s + Number(e.text.replace(/\D/g, "")) : s), 0);

  function act() {
    if (finished) return restart();
    const minutes = 10 * 60 + 30 + log.length * 7;
    setLog([{ time: `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`, text: step.log, place: stop[0] }, ...log]);
    setAt(at.step + 1 < steps.length ? { stop: at.stop, step: at.step + 1 } : { stop: at.stop + 1, step: 0 });
  }

  // the day plays itself while it is on screen, until the visitor takes over
  useEffect(() => {
    const seer = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    seer.observe(stage.current!);
    return () => seer.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !seen || !motion.moving) return;
    const t = setTimeout(act, finished ? 4000 : 1600);
    return () => clearTimeout(t);
  });

  const done = Math.min(at.stop, trade.stops.length);

  return (
    <>
      <a className="skip" href="#try">Skip to the demo</a>
      <div className="progress" aria-hidden="true" />
      <header className="nav">
        <a href="#top" aria-label="Rahbeat by Workzap, top of page"><Rahbeat /></a>
        <a className="btn" href="#demo">Get a demo</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="pitch">
            <h1><span>Every visit,</span><span>on record</span></h1>
            <p className="lead">Rahbeat is being built for any business with a team in the field: an app for the person visiting, an app for the owner, and a website with live tracking</p>
            <div className="pick" role="group" aria-label="What does your team do?">
              <p>What does your team do?</p>
              <div>
                {TRADES.map((t) => <button type="button" key={t.id} aria-pressed={t.id === trade.id} onClick={() => pick(t)}>{t.label}</button>)}
              </div>
            </div>
            <div className="cta">
              <a className="btn" href="#try">Watch a day</a>
              {motion.reduced && (
                <button type="button" className="pause" aria-pressed={motion.moving} onClick={() => { motion.set(!motion.moving); setAuto(!motion.moving); }}>
                  {motion.moving ? "Turn animation off" : "Turn animation on"}
                </button>
              )}
            </div>
          </div>
          <HeroArt moving={motion.moving} />
        </section>

        <section className="try" id="try" aria-labelledby="try-h">
          <div className="head">
            <h2 id="try-h">Run a {trade.person.toLowerCase()}’s day</h2>
            <p>Watch it play, or tap the dark button yourself. Switch parts off and the day gets shorter.</p>
            <div className="parts" role="group" aria-label="Parts switched on">
              {MODULES.map(([id, label]) => (
                <button type="button" key={id} role="switch" aria-checked={on[id]} onClick={() => { setOn({ ...on, [id]: !on[id] }); restart(); }}>
                  <i aria-hidden="true" />{label}
                </button>
              ))}
            </div>
          </div>

          <div className="stage" ref={stage} data-trade={trade.id}>
            {log.length > 0 && <span className="packet" key={log.length} aria-hidden="true">{log[0].text}</span>}
            <div className="phone" key={`p-${trade.id}`}>
              <div className="screen">
                <p className="hi"><span>{trade.person}</span><b>{finished ? "Day done" : "Today"}</b></p>
                <Gauge done={Math.min(at.stop, trade.stops.length)} of={trade.stops.length} />
                <div className="card" key={`${trade.id}-${at.stop}-${at.step}`}>
                  {!finished && <span className="icon"><Icon kind={step.kind} /></span>}
                  {finished ? (
                    <><p className="small">All {trade.places} visited</p><p className="title">Well done</p><p className="small">The day is on record.</p></>
                  ) : (
                    <>
                      <p className="small">Stop {at.stop + 1}: {stop[0]}, {stop[1]}</p>
                      <p className="title">{step.title}</p>
                      <p className="small">{step.hint}</p>
                    </>
                  )}
                </div>
                <div className="dots" aria-hidden="true">{steps.map((s, i) => <i key={s.kind} className={finished || i < at.step ? "done" : i === at.step ? "now" : ""} />)}</div>
                <p className="sent" aria-hidden="true">{log[0] ? `Office got: ${log[0].text}` : ""}</p>
                <button type="button" className={auto ? "act auto" : "act"} key={`b${log.length}`} onClick={() => { setAuto(false); act(); }}>{finished ? "Start again" : step.button}</button>
              </div>
            </div>

            <div className="board">
              <p className="board-h">Office board <span>in design</span></p>
              <ol className="route" aria-label="Stops on the route" style={{ "--go": Math.min(done, trade.stops.length - 1) / (trade.stops.length - 1) } as React.CSSProperties}>
                <li className="van" aria-hidden="true" />
                {trade.stops.map((s, i) => <li key={s[0]} className={i < done ? "done" : i === done ? "now" : ""}><i>{i < done ? "✓" : i + 1}</i>{s[0]}</li>)}
              </ol>
              <dl>
                <div><dt>Visits</dt><dd key={done}>{done}</dd></div>
                {on.order && trade.modules.order && <div><dt>Ordered</dt><dd key={sum("Order")}>{rs(sum("Order"))}</dd></div>}
                {on.payment && trade.stops.some((s) => s[3]) && <div><dt>Collected</dt><dd key={sum("Collected")}>{rs(sum("Collected"))}</dd></div>}
              </dl>
              <ul aria-live="polite">
                {log.length === 0 && <li className="empty">Waiting for the first check-in.</li>}
                {log.slice(0, 4).map((e, i) => <li key={log.length - i}><time>{e.time}</time><b>{e.text}</b><span>{e.place}</span></li>)}
              </ul>
            </div>
          </div>
          <button type="button" className="pause" onClick={() => { if (!motion.moving) { motion.set(true); setAuto(true); } else setAuto(!auto); }}>{auto && motion.moving ? "Pause the day" : "Play the day"}</button>
        </section>

        <Screens />

        <section className="ask" id="demo" aria-labelledby="ask-h">
          <div>
            <h2 id="ask-h">Tell us how your team works</h2>
            <p>Ask for a walk through, or get support. English and Urdu.</p>
          </div>
          <DemoForm />
        </section>
      </main>

      <footer>
        <a href="https://workzap.ai" aria-label="Workzap website"><Workzap /></a>
        <a href="#demo">Support</a>
        <p>Rahbeat is a Workzap product and is still being built. It is not on any app store yet, and there is no iPhone app. The screens here are design previews, and every name and figure in them is invented.</p>
      </footer>
    </>
  );
}
