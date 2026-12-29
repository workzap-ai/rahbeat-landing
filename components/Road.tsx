"use client";

import { useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { Device, Screen } from "./Device";
import { Sky } from "./Sky";
import { gsap, useMotion } from "@/lib/motion";
import { rs } from "@/lib/trades";
import { Count } from "./Count";
import { AiShot } from "./AiShot";
import { Scene, type SceneKind } from "./Scene";
import { Skyline } from "./Hero";

// Two visits one after another, then the end of the day. Every name and figure is invented.
type Stop = { time: string; shot: string; scene?: SceneKind; ai?: "camera" | "result"; sign: string; title: string; text: string; toast: string; visits: number; order: number; paid: number };
export const STOPS: Stop[] = [
  { time: "09:00", shot: "start", sign: "Depot", title: "Start the day", text: "One check-in marks attendance and starts location sharing for the working day.", toast: "Day started", visits: 0, order: 0, paid: 0 },
  { time: "12:20", shot: "travel", sign: "On the way", title: "Go to the shop", text: "Google Maps guidance inside the app, by truck, van or bike.", toast: "24 min to go", visits: 2, order: 0, paid: 0 },
  { time: "12:31", shot: "visit", scene: "enter", sign: "Sample Shop C", title: "Walk in and check in", text: "The place and time are saved, so the visit is proven.", toast: "Checked in", visits: 2, order: 0, paid: 0 },
  { time: "12:33", shot: "ai-camera", ai: "camera", scene: "shoot", sign: "Sample Shop C", title: "Photograph the shelf", text: "Any shelf, any goods: groceries, medicine, hardware, clothes.", toast: "Taking the photo", visits: 2, order: 0, paid: 0 },
  { time: "12:34", shot: "ai-result", ai: "result", scene: "read", sign: "Sample Shop C", title: "AI reads the photo", text: "It gives a score and shows what to fix. A person always checks it.", toast: "AI is checking", visits: 2, order: 0, paid: 0 },
  { time: "12:40", shot: "order", scene: "order", sign: "Sample Shop C", title: "Take the order", text: "Pick items and quantities while standing with the shopkeeper.", toast: "Order Rs 7,560 sent", visits: 2, order: 7560, paid: 0 },
  { time: "12:45", shot: "cheque", scene: "cheque", sign: "Sample Shop C", title: "Collect the payment", text: "Cash, cheque or bank transfer. A photo of the cheque goes with it.", toast: "Cheque received", visits: 2, order: 7560, paid: 0 },
  { time: "12:47", shot: "paid", scene: "paid", sign: "Sample Shop C", title: "Payment on record", text: "Amount and receipt are saved for the office to check.", toast: "Payment saved", visits: 2, order: 7560, paid: 50000 },
  { time: "12:52", shot: "done", scene: "leave", sign: "Sample Shop C", title: "Visit done", text: "Out of the door, and the next shop is already waiting.", toast: "Visit done", visits: 3, order: 7560, paid: 50000 },
  { time: "12:54", shot: "travel", scene: "board", sign: "Sample Shop C", title: "On to the next shop", text: "Back on the road. There is no limit on visits in a day.", toast: "Next stop 4 of 6", visits: 3, order: 7560, paid: 50000 },
  { time: "13:15", shot: "home", scene: "enter", sign: "Sample Shop D", title: "Next visit starts", text: "The same simple steps at every door.", toast: "Checked in", visits: 3, order: 7560, paid: 50000 },
  { time: "13:24", shot: "order", scene: "order", sign: "Sample Shop D", title: "Another order", text: "Visit after visit, the totals keep adding up.", toast: "Order Rs 4,200 sent", visits: 4, order: 11760, paid: 50000 },
  { time: "17:45", shot: "ended", sign: "Depot", title: "End the day", text: "After the last visit: visits, orders and money in one summary for the owner.", toast: "Day ended", visits: 6, order: 92300, paid: 92500 },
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
        id: "ride", trigger: root.current, start: "top top", end: () => `+=${far() * 0.75}`, pin: true, scrub: 0.7, invalidateOnRefresh: true,
        onUpdate: (s) => {
          setAt(Math.round(s.progress * (STOPS.length - 1)));
          spin.forEach((set) => set(s.progress * 9000));
        },
      },
    });
    const along = () => ({ trigger: root.current, start: "top top", end: () => `+=${far() * 0.75}`, scrub: 0.7, invalidateOnRefresh: true });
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
        .from(q(".said"), { scale: 0.3, autoAlpha: 0, duration: 0.45 }, 0.75);
      // only the plain stops have a shop front with an awning and a pin
      if (q(".pin").length) show
        .from(q(".shop"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.7 }, 0.1)
        .from(q(".awning path"), { scaleY: 0, transformOrigin: "50% 0%", duration: 0.4, stagger: 0.04 }, 0.35)
        .from(q(".pin"), { y: -90, autoAlpha: 0, duration: 0.6, ease: "bounce.out" }, 0.55);
    });
  });

  const now = STOPS[at];

  return (
    <section className={`road-sec${now.scene ? " indoors" : ""}`} id="road" ref={root} aria-labelledby="road-h">
      <div className="road-sky" />
      <div className="road-sun" aria-hidden="true" />
      <Sky />
      <Skyline className="road-town" seed={2} />
      <div className="street" aria-hidden="true" />

      <div className="stage" aria-hidden="true">
        {STOPS.map((s, i) => s.scene && <div key={s.time} className={`set${i === at ? " on" : ""}`}><Scene kind={s.scene} sign={s.sign} /></div>)}
      </div>

      <div className="road-top">
        <div>
          <span className="tag">For your salesperson</span>
          <h2 id="road-h">Follow one working day</h2>
          <p>For one bike or a whole fleet of trucks. Keep scrolling</p>
        </div>
        <dl className="hud">
          <div><dt>Visits</dt><dd><Count to={now.visits} show={String} /></dd></div>
          <div><dt>Ordered</dt><dd><Count to={now.order} show={rs} /></dd></div>
          <div><dt>Collected</dt><dd><Count to={now.paid} show={rs} /></dd></div>
        </dl>
      </div>

      <ol className="track">
        {STOPS.map((s, i) => (
          <li className={`stop${s.scene ? " has-scene" : ""}${i === at ? " on" : ""}`} key={s.time}>
            <div className="info">
              <time>{s.time}</time>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <div className="shot">
              <Device os="droid">{s.ai ? <AiShot step={s.ai} /> : <Screen shot={s.shot} alt={s.shot === "travel" ? "Google Maps directions in the Android test build" : `The app’s screen: ${s.title}`} />}</Device>
              <span className="said">{s.toast}</span>
            </div>
            {!s.scene && (
              <div className="place">
                <span className="pin" aria-hidden="true" />
                <Shop name={s.sign} />
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="ground" aria-hidden="true"><div className="lane" /></div>
      <Truck />
      <div className="moto" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/story/bike.webp")} alt="" width={620} height={522} />
      </div>
      <p className="fleet big">Big business</p>
      <p className="fleet small">Small business</p>
      <ol className="rail" aria-hidden="true">
        {STOPS.map((s, i) => <li key={s.time} className={i <= at ? "on" : ""}>{s.time}</li>)}
      </ol>
    </section>
  );
}
