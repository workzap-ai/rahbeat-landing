"use client";

import { useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { gsap, useMotion } from "@/lib/motion";
import { rs } from "@/lib/trades";
import { Count } from "./Count";
import { Skyline } from "./Hero";

// One visit, then the end of the day. Times and figures match the design screens, all invented.
const STOPS = [
  { time: "12:31", shot: "home", sign: "Front door", title: "Check in at the door", text: "The place and time are read once, when the visit starts.", toast: "Checked in", visits: 3, order: 0, paid: 0 },
  { time: "12:34", shot: "visit", sign: "Shelf", title: "Photo of the shelf", text: "The picture is saved with the visit, not in a phone gallery.", toast: "Photo saved", visits: 3, order: 0, paid: 0 },
  { time: "12:40", shot: "order", sign: "Counter", title: "Take the order", text: "Pick the items and quantities while standing at the counter.", toast: "Order Rs 7,560 sent", visits: 3, order: 7560, paid: 0 },
  { time: "12:47", shot: "payment", sign: "Cash desk", title: "Record the money", text: "The amount and receipt number go on the record.", toast: "Payment Rs 12,500 recorded", visits: 3, order: 7560, paid: 12500 },
  { time: "17:45", shot: "endday", sign: "Depot", title: "Close the day", text: "Visits, orders and money in one summary for the owner.", toast: "Day ended", visits: 5, order: 92300, paid: 55000 },
];

function Shop({ name }: { name: string }) {
  return (
    <svg className="shop" viewBox="0 0 260 220" aria-hidden="true">
      <rect className="wall" x="20" y="46" width="220" height="174" rx="8" />
      <rect className="board-sign" x="36" y="14" width="188" height="46" rx="12" />
      <text x="130" y="44" textAnchor="middle">{name}</text>
      <g className="awning">
        {Array.from({ length: 8 }, (_, i) => <path key={i} className={i % 2 ? "b" : "a"} d={`M${12 + i * 29.5} 70h29.5v30a14.75 14.75 0 0 1-29.5 0z`} />)}
      </g>
      <rect className="pane" x="38" y="132" width="92" height="62" rx="8" />
      <path className="goods" d="M48 184v-20h16v20zM72 184v-32h16v32zM96 184v-24h16v24z" />
      <rect className="door" x="160" y="130" width="62" height="90" rx="8" />
      <circle className="knob" cx="210" cy="178" r="4" />
    </svg>
  );
}

/** A rep on a bike, seen from the side. Original drawing. */
function Rider() {
  const wheel = (cx: number) => (
    <g>
      <circle className="tyre" cx={cx} cy="112" r="27" />
      <g className="spokes">
        <circle cx={cx} cy="112" r="24" fill="none" stroke="none" />
        <path d={`M${cx - 24} 112h48M${cx} 88v48M${cx - 17} 95l34 34M${cx + 17} 95l-34 34`} />
      </g>
    </g>
  );
  return (
    <svg className="rider-bike" viewBox="0 0 200 145" aria-hidden="true">
      {wheel(40)}{wheel(160)}
      <path className="frame" d="M40 112L76 78h50l34 34M76 78l20 34h-56M96 112l30-34-8-22h16" />
      <rect className="crate" x="18" y="40" width="50" height="40" rx="8" />
      <circle className="crate-dot" cx="43" cy="60" r="8" />
      <path className="leg" d="M84 74l34 10-10 28" />
      <path className="torso" d="M84 72c2-22 12-34 28-34" />
      <path className="arm" d="M104 48l26 12" />
      <circle className="head-dot" cx="120" cy="22" r="14" />
      <path className="cap-hat" d="M106 20a14 14 0 0 1 28 0h10" />
    </svg>
  );
}

export function Road() {
  const root = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);

  useMotion(root, () => {
    const track = root.current!.querySelector<HTMLElement>(".track")!;
    const panels = gsap.utils.toArray<HTMLElement>(".stop");
    const far = () => track.scrollWidth - track.clientWidth;
    const spin = gsap.utils.toArray<SVGGElement>(".spokes").map((el) => gsap.quickSetter(el, "rotation", "deg"));
    gsap.set(".spokes", { transformOrigin: "50% 50%" });

    const ride = gsap.to(track, {
      x: () => -far(), ease: "none",
      scrollTrigger: {
        trigger: root.current, start: "top top", end: () => `+=${far() * 1.25}`, pin: true, scrub: 0.7, invalidateOnRefresh: true,
        onUpdate: (s) => {
          setAt(Math.round(s.progress * (STOPS.length - 1)));
          spin.forEach((set) => set(s.progress * 5400));
        },
      },
    });
    const along = () => ({ trigger: root.current, start: "top top", end: () => `+=${far() * 1.25}`, scrub: 0.7, invalidateOnRefresh: true });
    gsap.to(".lane", { backgroundPositionX: () => `${-far() * 1.6}px`, ease: "none", scrollTrigger: along() });
    gsap.to(".road-town", { xPercent: -28, ease: "none", scrollTrigger: along() });
    gsap.to(".road-sky", { keyframes: { backgroundColor: ["#bbd4f6", "#dbe9fc", "#ffe6c4", "#f6c7ae", "#8ea3da"] }, ease: "none", scrollTrigger: along() });
    gsap.to(".road-sun", { keyframes: { x: ["0vw", "20vw", "40vw", "60vw", "76vw"], y: [60, -10, -30, 10, 110] }, ease: "none", scrollTrigger: along() });

    panels.forEach((p, i) => {
      const q = gsap.utils.selector(p);
      const show = gsap.timeline({
        scrollTrigger: i === 0 ? { trigger: root.current, start: "top 55%", toggleActions: "play none none reverse" } : { trigger: p, containerAnimation: ride, start: "left 62%", toggleActions: "play none none reverse" },
        defaults: { ease: "back.out(1.6)" },
      });
      show
        .from(q(".shot"), { y: 160, rotation: 14, scale: 0.7, autoAlpha: 0, duration: 0.7 })
        .from(q(".info > *"), { x: -60, autoAlpha: 0, duration: 0.5, stagger: 0.08, ease: "power3.out" }, 0.05)
        .from(q(".shop"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.7 }, 0.1)
        .from(q(".awning path"), { scaleY: 0, transformOrigin: "50% 0%", duration: 0.4, stagger: 0.04 }, 0.35)
        .from(q(".pin"), { y: -90, autoAlpha: 0, duration: 0.6, ease: "bounce.out" }, 0.55)
        .from(q(".said"), { scale: 0.3, autoAlpha: 0, duration: 0.45 }, 0.75);
    });
  });

  const now = STOPS[at];

  return (
    <section className="road-sec" id="road" ref={root} aria-labelledby="road-h">
      <div className="road-sky" />
      <div className="road-sun" aria-hidden="true" />
      <Skyline className="road-town" seed={2} />

      <div className="road-top">
        <div>
          <h2 id="road-h">Follow one day</h2>
          <p>One visit, then the end of the day. Keep scrolling</p>
        </div>
        <dl className="hud">
          <div><dt>Visits</dt><dd><Count to={now.visits} show={String} /></dd></div>
          <div><dt>Ordered</dt><dd><Count to={now.order} show={rs} /></dd></div>
          <div><dt>Collected</dt><dd><Count to={now.paid} show={rs} /></dd></div>
        </dl>
      </div>

      <ol className="track">
        {STOPS.map((s) => (
          <li className="stop" key={s.time}>
            <div className="info">
              <time>{s.time}</time>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <div className="shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/shots/rep-${s.shot}.webp`)} width={370} height={772} alt={`Design preview: ${s.title}`} />
              <span className="said">{s.toast}</span>
            </div>
            <div className="place">
              <span className="pin" aria-hidden="true" />
              <Shop name={s.sign} />
            </div>
          </li>
        ))}
      </ol>

      <div className="ground" aria-hidden="true"><div className="lane" /></div>
      <Rider />
      <ol className="rail" aria-hidden="true">
        {STOPS.map((s, i) => <li key={s.time} className={i <= at ? "on" : ""}>{s.time}</li>)}
      </ol>
    </section>
  );
}
