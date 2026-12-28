"use client";

import { useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { Device, Screen } from "./Device";
import { Sky } from "./Sky";
import { gsap, useMotion } from "@/lib/motion";
import { rs } from "@/lib/trades";
import { Count } from "./Count";
import { Skyline } from "./Hero";

// One visit, then the end of the day. Times and figures match the design screens, all invented.
export const STOPS = [
  { time: "12:20", shot: "travel", sign: "On the way", title: "Travel to the shop", text: "Google Maps guidance inside the app: real roads, turns, time and distance left.", toast: "8 min to go", visits: 2, order: 0, paid: 0 },
  { time: "12:31", shot: "home", sign: "Front door", title: "Check in at the door", text: "The place and time are read once, when the visit starts.", toast: "Checked in", visits: 2, order: 0, paid: 0 },
  { time: "12:34", shot: "visit", sign: "Shelf", title: "Photo of the shelf", text: "The picture is saved with the visit, not in a phone gallery.", toast: "Photo saved", visits: 2, order: 0, paid: 0 },
  { time: "12:40", shot: "order", sign: "Counter", title: "Take the order", text: "Pick the items and quantities while standing at the counter.", toast: "Order Rs 7,560 sent", visits: 2, order: 7560, paid: 0 },
  { time: "12:47", shot: "payment", sign: "Cash desk", title: "Record the money", text: "The amount and receipt number go on the record.", toast: "Payment Rs 12,500 recorded", visits: 2, order: 7560, paid: 12500 },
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

/** What happens at a stop: a camera flash, parcels leaving, coins coming in, confetti at the end. */
function Effect({ shot }: { shot: string }) {
  const kind = ({ visit: "flash", order: "parcels", payment: "coins", endday: "confetti" } as Record<string, string>)[shot];
  if (!kind) return null;
  return (
    <span className={`fx ${kind}`} aria-hidden="true">
      {Array.from({ length: kind === "flash" ? 1 : kind === "confetti" ? 26 : 5 }, (_, i) => <i key={i} style={{ "--i": i, "--x": `${(i * 61.8) % 100}%` } as React.CSSProperties} />)}
    </span>
  );
}

/** The truck from the app's own home screen, with turning hubs drawn over its wheels. */
function Truck() {
  return (
    <svg className="truck" viewBox="0 0 760 393" aria-hidden="true">
      {[0, 1, 2].map((i) => <circle key={i} className="puff" cx="20" cy="325" r="16" style={{ animationDelay: `${i * 0.33}s` }} />)}
      <image href={asset("/truck.webp")} width="760" height="393" />
      {[147, 601].map((cx) => (
        <g className="spokes" key={cx}>
          <circle cx={cx} cy="335" r="30" />
          {[0, 72, 144, 216, 288].map((d) => <rect key={d} x={cx - 4} y="309" width="8" height="18" rx="4" transform={`rotate(${d} ${cx} 335)`} />)}
        </g>
      ))}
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
        id: "ride", trigger: root.current, start: "top top", end: () => `+=${far() * 1.25}`, pin: true, scrub: 0.7, invalidateOnRefresh: true,
        onUpdate: (s) => {
          setAt(Math.round(s.progress * (STOPS.length - 1)));
          spin.forEach((set) => set(s.progress * 5400));
        },
      },
    });
    const along = () => ({ trigger: root.current, start: "top top", end: () => `+=${far() * 1.25}`, scrub: 0.7, invalidateOnRefresh: true });
    gsap.to(".lane", { backgroundPositionX: () => `${-far() * 1.6}px`, ease: "none", scrollTrigger: along() });
    gsap.to(".street", { backgroundPositionX: () => `${-far() * 0.9}px`, ease: "none", scrollTrigger: along() });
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
      <Sky />
      <Skyline className="road-town" seed={2} />
      <div className="street" aria-hidden="true" />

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
        {STOPS.map((s, i) => (
          <li className="stop" key={s.time}>
            <div className="info">
              <time>{s.time}</time>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <div className="shot">
              <Device os={i % 2 ? "ios" : "droid"}><Screen shot={s.shot} alt={s.shot === "travel" ? "Google Maps directions in the Android test build" : `Design preview: ${s.title}`} /></Device>
              <span className="said">{s.toast}</span>
              <span className="os">{i % 2 ? "iPhone, coming" : "Android"}</span>
              <Effect shot={s.shot} />
            </div>
            <div className="place">
              <span className="pin" aria-hidden="true" />
              <Shop name={s.sign} />
            </div>
          </li>
        ))}
      </ol>

      <div className="ground" aria-hidden="true"><div className="lane" /></div>
      <Truck />
      <ol className="rail" aria-hidden="true">
        {STOPS.map((s, i) => <li key={s.time} className={i <= at ? "on" : ""}>{s.time}</li>)}
      </ol>
    </section>
  );
}
