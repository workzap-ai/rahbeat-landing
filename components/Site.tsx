"use client";

import { useState } from "react";
import { MODULES, TRADES, rs, type Module, type Trade } from "@/lib/trades";
import { DemoForm } from "./DemoForm";
import { Rahbeat, Workzap } from "./Logo";
import { Screens } from "./Screens";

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

  return (
    <>
      <a className="skip" href="#try">Skip to the demo</a>
      <header className="nav">
        <a href="#top" aria-label="Rahbeat by Workzap, top of page"><Rahbeat /></a>
        <a className="btn" href="#demo">Get a demo</a>
      </header>

      <main id="top">
        <section className="hero">
          <h1>Every visit,<br />on record.</h1>
          <p className="lead">Rahbeat is being built for any business with a team in the field: an app for the person visiting, an app for the owner, and a website with live tracking.</p>
          <div className="pick" role="group" aria-label="What does your team do?">
            <p>What does your team do?</p>
            <div>
              {TRADES.map((t) => <button type="button" key={t.id} aria-pressed={t.id === trade.id} onClick={() => pick(t)}>{t.label}</button>)}
            </div>
          </div>
        </section>

        <section className="try" id="try" aria-labelledby="try-h">
          <div className="head">
            <h2 id="try-h">Run a {trade.person.toLowerCase()}’s day.</h2>
            <p>Tap the dark button on the phone and watch the office board fill. Switch parts off and the day gets shorter.</p>
            <div className="parts" role="group" aria-label="Parts switched on">
              {MODULES.map(([id, label]) => (
                <button type="button" key={id} role="switch" aria-checked={on[id]} onClick={() => { setOn({ ...on, [id]: !on[id] }); restart(); }}>
                  <i aria-hidden="true" />{label}
                </button>
              ))}
            </div>
          </div>

          <div className="stage">
            <div className="phone">
              <div className="screen">
                <p className="hi"><span>{trade.person}</span><b>{finished ? "Day done" : "Today"}</b></p>
                <Gauge done={Math.min(at.stop, trade.stops.length)} of={trade.stops.length} />
                <div className="card" key={`${trade.id}-${at.stop}-${at.step}`}>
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
                <button type="button" className="act" onClick={act}>{finished ? "Start again" : step.button}</button>
              </div>
            </div>

            <div className="board">
              <p className="board-h">Office board <span>in design</span></p>
              <dl>
                <div><dt>Visits</dt><dd>{Math.min(at.stop, trade.stops.length)}</dd></div>
                {on.order && trade.modules.order && <div><dt>Ordered</dt><dd>{rs(sum("Order"))}</dd></div>}
                {on.payment && trade.stops.some((s) => s[3]) && <div><dt>Collected</dt><dd>{rs(sum("Collected"))}</dd></div>}
              </dl>
              <ul aria-live="polite">
                {log.length === 0 && <li className="empty">Nothing yet. Check in on the phone.</li>}
                {log.slice(0, 6).map((e, i) => <li key={log.length - i}><time>{e.time}</time><b>{e.text}</b><span>{e.place}</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        <Screens />

        <section className="ask" id="demo" aria-labelledby="ask-h">
          <div>
            <h2 id="ask-h">Tell us how your team works.</h2>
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
