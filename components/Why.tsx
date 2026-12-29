"use client";

import { useRef, useState } from "react";
import { gsap, useMotion } from "@/lib/motion";

// A business owner's four daily questions, and what Rehbar records instead of a phone call.
const ROWS = [
  { ask: "Did they really visit the shop?", title: "Every visit is proven", text: "Check-in saves the place and the time at the shop door." },
  { ask: "Where is that order? Who wrote it down?", title: "Orders reach the office by themselves", text: "Taken at the shop. With no signal, they wait on the phone and go later." },
  { ask: "The shop says it paid. Where is the money?", title: "Every payment has a record", text: "Amount, receipt number and a photo of the cheque or cash." },
  { ask: "Is our product really on the shelf?", title: "The shelf photo answers", text: "AI reads it and shows empty space and missing price tags." },
];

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
        <h2 id="why-h">Why Rehbar?</h2>
        <p>When your team is out of the office, you only know what they tell you on the phone. Rehbar turns those questions into records.</p>
      </div>
      <ul>
        {ROWS.map((r, i) => (
          <li key={r.ask} className={i < solved ? "solved" : ""}>
            <div className="flip">
              <p className="ask-face"><span aria-hidden="true">?</span>{r.ask}</p>
              <div className="answer-face"><span aria-hidden="true">✓</span><h3>{r.title}</h3><p>{r.text}</p></div>
            </div>
          </li>
        ))}
      </ul>
      <p className="count" aria-hidden="true"><b>{solved}</b> of {ROWS.length} answered</p>
    </section>
  );
}
