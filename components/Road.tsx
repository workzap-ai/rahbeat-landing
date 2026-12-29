"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { Device, Screen } from "./Device";
import { Sky } from "./Sky";
import { gsap, useMotion } from "@/lib/motion";
import { rs } from "@/lib/trades";
import { Count } from "./Count";
import { Skyline } from "./Hero";
import { AiShot } from "./AiShot";
import { Walker } from "./Walker";
import { Prop, type PropName } from "./Prop";

// Two visits, then the end of the day. "act" opens the shop up and plays that step inside it. All names and figures are invented.
type Stop = { time: string; shot: string; prop?: PropName; foot?: boolean; sign: string; title: string; text: string; toast: string; visits: number; order: number; paid: number };
export const STOPS: Stop[] = [
  { time: "09:00", shot: "start", sign: "Depot", title: "Start the day", text: "One first check-in marks attendance and starts location sharing for the day.", toast: "Day started", visits: 0, order: 0, paid: 0 },
  { time: "12:20", shot: "travel", sign: "Sana Traders", title: "Travel to the shop", text: "Google Maps guidance inside the app: real roads, turns, time and distance left.", toast: "24 min to go", visits: 2, order: 0, paid: 0 },
  { time: "12:31", shot: "home", foot: true, sign: "Sana Traders", title: "Check in at the door", text: "The place and time are read once, when the visit starts.", toast: "Checked in", visits: 2, order: 0, paid: 0 },
  { time: "12:32", shot: "visit", prop: "none", foot: true, sign: "Sana Traders", title: "Open the visit", text: "Take a photo, order, payment and visit report, on one screen.", toast: "Visit open", visits: 2, order: 0, paid: 0 },
  { time: "12:34", shot: "ai-camera", prop: "none", foot: true, sign: "Sana Traders", title: "Photo of the shelf", text: "The picture is saved with the visit, not in a phone gallery.", toast: "Photo saved", visits: 2, order: 0, paid: 0 },
  { time: "12:36", shot: "ai-shelf", prop: "none", foot: true, sign: "Sana Traders", title: "AI reads the photo", text: "Brand labels, price tags, cleanliness and empty space, with a score.", toast: "Shelf checked", visits: 2, order: 0, paid: 0 },
  { time: "12:40", shot: "order", prop: "order", foot: true, sign: "Sana Traders", title: "Take the order", text: "Pick the items and quantities while standing at the counter.", toast: "Order Rs 7,560 sent", visits: 2, order: 7560, paid: 0 },
  { time: "12:45", shot: "cheque", prop: "cheque", foot: true, sign: "Sana Traders", title: "Receive the cheque", text: "The shopkeeper hands it over, and the amount is entered.", toast: "Cheque received", visits: 2, order: 7560, paid: 0 },
  { time: "12:47", shot: "ai-cheque", prop: "none", foot: true, sign: "Sana Traders", title: "AI reads the cheque", text: "It reads the amount in figures and in words. A person checks and saves.", toast: "Payment saved", visits: 2, order: 7560, paid: 12500 },
  { time: "12:49", shot: "paid", prop: "paid", foot: true, sign: "Sana Traders", title: "Record the money", text: "The amount and receipt number go on the record.", toast: "Payment saved", visits: 2, order: 7560, paid: 62500 },
  { time: "12:51", shot: "ai-report", prop: "none", foot: true, sign: "Sana Traders", title: "Write the visit report", text: "Choose what happened, add a note and send it before you leave.", toast: "Report sent", visits: 2, order: 7560, paid: 62500 },
  { time: "12:52", shot: "done", foot: true, sign: "Sana Traders", title: "Visit done", text: "The truck moves on and the next stop is ready.", toast: "Visit done", visits: 3, order: 7560, paid: 62500 },
  { time: "12:55", shot: "travel", sign: "Noor Store", title: "On to the next shop", text: "The next shop is on the map, with the way to it.", toast: "Next: Noor Store", visits: 3, order: 7560, paid: 62500 },
  { time: "13:15", shot: "home", foot: true, sign: "Noor Store", title: "Next visit", text: "The same steps at every door, as many shops as the day holds.", toast: "Checked in", visits: 3, order: 7560, paid: 62500 },
  { time: "17:45", shot: "ended", sign: "Depot", title: "Close the day", text: "Visits, orders and money in one summary for the owner.", toast: "Day ended", visits: 6, order: 92300, paid: 92500 },
];

// pixels of scrolling for each pixel the road travels
const PACE = 0.6;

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
          {/* the inner group turns by itself while the truck is travelling */}
          <g className="hub" style={{ transformOrigin: `${cx}px 335px` }}>
            <circle cx={cx} cy="335" r="30" />
            {[0, 72, 144, 216, 288].map((d) => <rect key={d} x={cx - 4} y="309" width="8" height="18" rx="4" transform={`rotate(${d} ${cx} 335)`} />)}
          </g>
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
        id: "ride", trigger: root.current,
        // the road never rests between two steps: it glides on to the next one in the direction of the scroll
        snap: { snapTo: 1 / (STOPS.length - 1), inertia: false, duration: 1.5, delay: 0.1, ease: "sine.inOut" }, start: "top top", end: () => `+=${far() * PACE}`, pin: true, scrub: 1.1, invalidateOnRefresh: true,
        onUpdate: (s) => {
          setAt(Math.round(s.progress * (STOPS.length - 1)));
          spin.forEach((set) => set(s.progress * 5400));
        },
      },
    });
    const along = () => ({ trigger: root.current, start: "top top", end: () => `+=${far() * PACE}`, scrub: 1.1, invalidateOnRefresh: true });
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
        .from(q(".shot"), { y: 70, scale: 0.9, autoAlpha: 0, duration: 1.1, ease: "power3.out" })
        .from(q(".info > *"), { x: -40, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }, 0.1)
        .from(q(".said"), { scale: 0.6, autoAlpha: 0, duration: 0.7 }, 1.1);
      // the plain stops have a shop card; the others open the shop up, which moves by itself
      if (q(".pin").length) show
        .from(q(".shop"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.7 }, 0.1)
        .from(q(".awning path"), { scaleY: 0, transformOrigin: "50% 0%", duration: 0.4, stagger: 0.04 }, 0.35)
        .from(q(".pin"), { y: -90, autoAlpha: 0, duration: 0.6, ease: "bounce.out" }, 0.55);
    });
  });

  const now = STOPS[at];
  // each step plays from its beginning, and only once the road is on screen
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.5 });
    watch.observe(root.current!);
    return () => watch.disconnect();
  }, []);

  return (
    <section className={`road-sec${seen && now.shot === "travel" ? " going" : ""}${seen && now.foot ? " afoot" : ""}`} id="road" ref={root} aria-labelledby="road-h">
      <div className="road-sky" />
      <div className="road-sun" aria-hidden="true" />
      <Sky />
      <Skyline className="road-town" seed={2} />
      <div className="street" aria-hidden="true" />

      <div className="road-top">
        <div>
          <h2 id="road-h">Follow one day</h2>
          <p>One field person’s day, from first check-in to close. Keep scrolling</p>
        </div>
        <dl className="hud">
          <div><i className="bump" key={now.visits} /><dt>Visits</dt><dd><Count to={now.visits} show={String} /></dd></div>
          <div><i className="bump" key={now.order} /><dt>Ordered</dt><dd><Count to={now.order} show={rs} /></dd></div>
          <div><i className="bump" key={now.paid} /><dt>Collected</dt><dd><Count to={now.paid} show={rs} /></dd></div>
        </dl>
      </div>

      <ol className="track">
        {STOPS.map((s, i) => (
          <li className={`stop${s.prop ? ` with-prop p-${s.prop}` : ""}${seen && i === at ? " on" : ""}`} key={s.time}>
            <div className="info">
              <time>{s.time}</time>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <div className="shot">
              <Device os="droid">{s.shot.startsWith("ai-") ? <AiShot step={s.shot.slice(3) as "camera" | "shelf" | "cheque" | "report"} /> : <Screen shot={s.shot} alt={s.shot === "travel" ? "Google Maps directions in the Android test build" : `The app’s screen: ${s.title}`} />}</Device>
              <span className="said">{s.toast}</span>
            </div>
            <div className="place">
              {s.prop && seen && i === at && <Prop name={s.prop} />}
              {!s.prop && (
                <>
                  <span className="pin" aria-hidden="true" />
                  <Shop name={s.sign} />
                </>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="ground" aria-hidden="true"><div className="lane" /></div>
      <Truck />
      <div className="moto" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/story/bike.webp")} alt="" width={620} height={522} />
      </div>
      {seen && now.foot && <Walker step={at} />}
      <ol className="rail" aria-hidden="true">
        {STOPS.map((s, i) => <li key={s.time} className={i <= at ? "on" : ""}>{s.time}</li>)}
      </ol>
    </section>
  );
}
