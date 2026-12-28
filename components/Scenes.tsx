"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { CheckIn, Numbers, StartDay, TakeOrder, TakePayment } from "./Demos";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SCENES = [
  { tone: "sun", time: "9:00", title: "Start the day.", text: "One button. Attendance is marked and the route begins.", demo: <StartDay /> },
  { tone: "blue", time: "10:30", title: "Walk in knowing.", text: "What the shop owes and what is late, before you say hello.", demo: <CheckIn /> },
  { tone: "green", time: "10:45", title: "Order in taps.", text: "Stock and price on screen. Slide, and the office has it.", demo: <TakeOrder /> },
  { tone: "white", time: "11:00", title: "Take the money.", text: "Cash, cheque or bank, checked before it is saved.", demo: <TakePayment /> },
  { tone: "night", time: "18:00", title: "See your day.", text: "Orders, collections and visits, without asking the office.", demo: <Numbers /> },
];

/** Full-screen colour scenes that stack over each other; each holds a working piece of the app. */
export function Scenes() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const scenes = gsap.utils.toArray<HTMLElement>(".scene", root.current);
        // a scene taller than the window scrolls through before it sticks, so nothing is cut off
        const stick = () => scenes.forEach((s) => (s.style.top = `${Math.min(0, window.innerHeight - s.offsetHeight)}px`));
        stick();
        ScrollTrigger.addEventListener("refreshInit", stick);
        scenes.forEach((s, i) => {
          gsap.from(s.querySelectorAll(".scene-text > *"), { y: 80, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: s, start: "top 60%" } });
          gsap.fromTo(s.querySelector(".card"), { y: 140, rotate: i % 2 ? -7 : 7 }, { y: 0, rotate: 0, ease: "power2.out", scrollTrigger: { trigger: s, start: "top bottom", end: "top top", scrub: 0.6 } });
          if (i < scenes.length - 1) {
            gsap.to(s.querySelector(".scene-in"), { scale: 0.9, autoAlpha: 0.35, ease: "none", scrollTrigger: { trigger: scenes[i + 1], start: "top bottom", end: "top top", scrub: true } });
          }
        });
        return () => ScrollTrigger.removeEventListener("refreshInit", stick);
      });
    },
    { scope: root },
  );

  return (
    <div id="try" ref={root}>
      {SCENES.map((s) => (
        <section className={`scene ${s.tone}`} key={s.title}>
          <div className="scene-in">
            <div className="scene-text">
              <p className="time">{s.time}</p>
              <h2>{s.title}</h2>
              <p className="scene-p">{s.text}</p>
            </div>
            {s.demo}
          </div>
        </section>
      ))}
    </div>
  );
}
