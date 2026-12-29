"use client";

import { useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { Count } from "./Count";
import { Device } from "./Device";
import { gsap, useMotion } from "@/lib/motion";

// The app's own splash and welcome pages: its pictures and its words.
const PAGES = [
  { art: "day1", title: "Your day starts here", text: "Start your day with one button. Your location is shared only while you are on duty." },
  { art: "day_go", title: "Travel to each shop", text: "See today’s shops on the map and go to the next one. The app tells you when you have arrived." },
  { art: "day2", title: "Everything for a shop visit", text: "Check in when you arrive. Take the order and the payment, then check out." },
  { art: "day_ai", title: "AI checks your shop photos", text: "Take a photo of the shelf. AI gives a score and shows what to fix. You always check it yourself." },
  { art: "day3", title: "No internet? Keep working", text: "Your work is saved on this phone. It goes to the office by itself when the internet is back." },
];
const STEPS = [{ title: "The app opens", text: "The sun comes up over the city and becomes the pin." }, ...PAGES];

const img = (name: string) => asset(`/open/${name}.webp`);

/* eslint-disable @next/next/no-img-element */
function Overlay({ art, on }: { art: string; on: boolean }) {
  if (art === "day1") return <span className="ov waves"><i /><i /><i /></span>;
  if (art === "day_go") return (
    <span className="ov">
      <span className="ov-card turn"><b>350 m</b>Go straight</span>
      <span className="ov-card arrived">You have arrived</span>
      <img className="ov-pin" src={img("pin")} alt="" width={150} height={218} />
    </span>
  );
  if (art === "day2") return <span className="ov chips">{["Check in", "Order", "Payment", "Check out"].map((t, i) => <span key={t} style={{ "--i": i } as React.CSSProperties}>{t}</span>)}</span>;
  if (art === "day_ai") return (
    <span className="ov">
      <span className="scan" />
      <span className="score">
        <b><Count to={on ? 74 : 0} show={String} /></b>
        <small>out of 100, example</small>
        {["Well filled", "Neat and tidy", "No price tags", "Empty space"].map((t, i) => <span key={t} className={i < 2 ? "ok" : "fix"} style={{ "--i": i } as React.CSSProperties}>{t}</span>)}
      </span>
    </span>
  );
  return <span className="ov sends">{["Order", "Payment", "Photo"].map((t, i) => <span key={t} style={{ "--i": i } as React.CSSProperties}>{t}</span>)}</span>;
}

/** Splash, then the five welcome pages, turned by scrolling. */
export function Opening() {
  const root = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);

  useMotion(root, () => {
    gsap.to({}, {
      scrollTrigger: {
        trigger: root.current, start: "top top", end: () => `+=${window.innerHeight * 4.5}`, pin: true, invalidateOnRefresh: true,
        onUpdate: (s) => setAt(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length))),
      },
    });
  });

  return (
    <section className="op" ref={root} aria-labelledby="op-h">
      <div className="op-words">
        <span className="tag">For salespeople and visit staff</span>
        <h2 id="op-h">The app your field person carries all day</h2>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.title} className={i === at ? "on" : i < at ? "past" : ""}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="op-phone">
        <Device os="droid">
          <div className="welcome" role="img" aria-label={`${STEPS[at].title}. ${STEPS[at].text}`}>
            <div className="strip" style={{ translate: `${-Math.max(0, at - 1) * 100}% 0` }}>
              {PAGES.map((p, i) => (
                <div key={p.art} className={`page${i + 1 === at ? " on" : ""}`}>
                  <img className="art-img" src={img(p.art)} alt="" width={640} height={960} />
                  <Overlay art={p.art} on={i + 1 === at} />
                  <div className="told"><b>{p.title}</b><p>{p.text}</p></div>
                </div>
              ))}
            </div>
            <div className="foot">
              {at < PAGES.length && <span className="skip-b">Skip</span>}
              <span className="next-b">{at < PAGES.length ? "Next" : "Get started"}<i style={{ scale: `${at / PAGES.length} 1` }} /></span>
            </div>
            <div className={`splash${at === 0 ? " on" : ""}`}>
              <i className="sunball" />
              <img className="sunpin" src={img("pin")} alt="" width={150} height={218} />
              <b className="name">{[..."Rehbar"].map((c, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>)}</b>
              <img className="city" src={img("dawn")} alt="" width={1536} height={609} />
              <img className="car" src={asset("/truck.webp")} alt="" width={760} height={393} />
            </div>
          </div>
        </Device>
      </div>
    </section>
  );
}
