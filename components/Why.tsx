"use client";

import { useRef, useState } from "react";
import { gsap, useMotion } from "@/lib/motion";

// A business owner's daily questions, what Rehbar records instead of a phone call, and what it replaces.
const ROWS = [
  { ask: "Did they really visit the shop?", title: "Every visit is proven", text: "Check-in saves the place and the time, and the visit report says what happened." },
  { ask: "Where is that order? Who wrote it down?", title: "Orders reach the office by themselves", text: "Taken at the shop. With no signal, they wait on the phone and go later." },
  { ask: "The shop says it paid. Where is the money?", title: "Every payment has a record", text: "Amount, receipt number and a photo of the cheque or cash." },
  { ask: "Is our product really on the shelf?", title: "The shelf photo answers", text: "AI reads it and shows empty space and missing price tags." },
  { ask: "Is your field work lost in a WhatsApp group?", title: "Replaces the WhatsApp group", text: "Visits, photos, orders and payments go into one record, shop by shop, instead of scrolling a chat." },
];
// what else the same record does away with
const ALSO = ["Paper order book", "“Where are you?” calls", "Evening report typing"];

// each answer comes with a small moving picture of the proof
/** The WhatsApp mark, drawn here only to name the app being replaced. */
function ChatMark() {
  return (
    <>
      <path d="M2 40l3-10A19 19 0 1 1 12 37Z" fill="#25d366" />
      <path d="M13 13c2-2 5-1 6 2l1 4-2 2c2 4 4 6 8 8l2-2 5 2c1 4-2 6-5 6-9 0-18-10-18-17 0-2 1-4 3-5Z" fill="#fff" />
    </>
  );
}

function Proof({ i }: { i: number }) {
  if (i === 4) {
    return (
      <svg className="proof p4" viewBox="0 0 220 100" aria-hidden="true">
        <g transform="translate(6 26) scale(1.2)"><ChatMark /></g>
        <path className="swap-line" d="M72 50h64m-10-10 10 10-10 10" />
        <rect x="150" y="22" width="56" height="56" rx="16" fill="#1d4ed8" />
        <path d="M169 64V45q0-9 10-9h9" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <circle cx="191" cy="36" r="4.5" fill="#ffd98a" />
      </svg>
    );
  }
  return (
    <svg className={`proof p${i}`} viewBox="0 0 120 100" aria-hidden="true">
      {i === 0 && (
        <>
          <path className="road-line" d="M6 88C34 88 30 62 56 62s18 14 30 10" />
          <ellipse className="ring" cx="86" cy="72" rx="16" ry="6" />
          <g className="drop"><path d="M86 72c-10-13-16-21-16-30a16 16 0 0 1 32 0c0 9-6 17-16 30Z" /><circle cx="86" cy="42" r="6" /></g>
          <g className="chip"><rect x="8" y="24" width="46" height="20" rx="10" /><text x="31" y="38">12:31</text></g>
        </>
      )}
      {i === 1 && (
        <>
          <path className="office" d="M72 90V34h40v56M80 46h8M96 46h8M80 60h8M96 60h8M88 90V74h8v16" />
          <g className="slip"><rect x="10" y="36" width="34" height="42" rx="5" /><path d="M17 48h20M17 57h20M17 66h12" /></g>
          <path className="trail" d="M48 56h18" />
        </>
      )}
      {i === 2 && (
        <>
          <path className="receipt" d="M30 10h60v80l-10-7-10 7-10-7-10 7-10-7-10 7Z" />
          <path className="lines" d="M42 28h36M42 40h36M42 52h22" />
          <g className="stamp"><circle cx="78" cy="66" r="17" /><path d="m70 66 6 6 11-12" /></g>
        </>
      )}
      {i === 3 && (
        <>
          <path className="boards" d="M14 44h92M14 82h92" />
          {[[22, 22, 20], [42, 22, 20], [62, 22, 20], [22, 60, 18], [62, 60, 18], [80, 60, 18]].map(([x, y, h], n) => <rect className="box" key={n} x={x} y={y + (22 - h)} width="16" height={h} rx="3" />)}
          <rect className="gap" x="42" y="60" width="16" height="20" rx="3" />
          <path className="frame" d="M8 22V10h14M98 10h14v12M112 78v14H98M22 92H8V78" />
          <path className="scan" d="M12 14h96" />
        </>
      )}
    </svg>
  );
}

export function Why() {
  const root = useRef<HTMLElement>(null);
  const [solved, setSolved] = useState(0);

  useMotion(root, () => {
    gsap.to({}, {
      scrollTrigger: {
        trigger: root.current, start: "top top", end: () => `+=${window.innerHeight * 2.6}`, pin: true, invalidateOnRefresh: true,
        // the questions show first; then each one turns into its answer
        onUpdate: (s) => setSolved(Math.max(0, Math.min(ROWS.length, Math.floor(s.progress * (ROWS.length + 1.4))))),
      },
    });
    gsap.from(".why li", { x: (i) => (i % 2 ? 140 : -140), rotation: (i) => (i % 2 ? 7 : -7), autoAlpha: 0, duration: 0.7, ease: "back.out(1.5)", stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 60%", toggleActions: "play none none reverse" } });
  });

  return (
    <section className="why" id="why" ref={root} aria-labelledby="why-h">
      <div className="head">
        <span className="tag">For your business</span>
        <h2 id="why-h">Why your business needs Rehbar</h2>
        <p>Your people are out all day, selling or visiting. Without a record you only know what they tell you on the phone. Rehbar gives you the record.</p>
      </div>
      <ul>
        {ROWS.map((r, i) => (
          <li key={r.ask} className={`${i < solved ? "solved" : ""}${i === solved - 1 && solved < ROWS.length ? " now" : ""}`}>
            <div className="flip">
              <p className="ask-face"><span aria-hidden="true">{i === 4 ? <svg viewBox="0 0 42 42"><ChatMark /></svg> : "?"}</span>{r.ask}</p>
              <div className="answer-face"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 13 4.5 4.5L19 7" pathLength="1" /></svg></span><h3>{r.title}</h3><p>{r.text}</p>{i === 4 && <p className="also"><em>Also replaces</em>{ALSO.map((a) => <s key={a}>{a}</s>)}</p>}<Proof i={i} /></div>
            </div>
          </li>
        ))}
      </ul>
      <p className="count" aria-hidden="true">
        <span className="bars">{ROWS.map((r, i) => <i key={r.ask} className={i < solved ? "on" : ""} />)}</span>
        <span><b>{solved}</b> of {ROWS.length} answered</span>
      </p>
    </section>
  );
}
