"use client";

import { useRef } from "react";
import { asset } from "@/lib/asset";
import { gsap, useMotion } from "@/lib/motion";

const PHONES = [
  ["signin", "Sign in", "Owner app sign-in screen"],
  ["today", "Today at a glance", "Owner home screen with visits done, orders and money collected"],
  ["ok", "Approve from anywhere", "Orders and visits waiting for approval"],
];
const PINGS = ["4 people on the road", "Order waiting for approval", "Visit checked in"];

export function Owner() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    // the website starts lying down like a map on a table, then stands up to face you
    gsap.fromTo(".screen3d", { rotationX: 58, rotationZ: -9, scale: 0.6, y: 80 }, { rotationX: 0, rotationZ: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: ".monitor", start: "top 95%", end: "top 40%", scrub: 0.6 } });
    gsap.from(".ping-chip", { x: (i) => [-120, 120, -90][i], y: 60, scale: 0.2, autoAlpha: 0, ease: "back.out(1.8)", duration: 0.8, stagger: 0.25, scrollTrigger: { trigger: ".monitor", start: "top 30%", toggleActions: "play none none reverse" } });
    gsap.from(".own li", { y: (i) => 220 + i * 90, rotation: (i) => [-24, 14, -14, 24][i], autoAlpha: 0, ease: "power2.out", scrollTrigger: { trigger: ".own", start: "top 95%", end: "top 35%", scrub: 0.6 } });
  });

  return (
    <section className="owner" ref={root} aria-labelledby="owner-h">
      <div className="head">
        <span className="tag">For you, the owner</span>
        <h2 id="owner-h">See your whole field team live</h2>
        <p>Salespeople and visit staff on one map on the website, and a separate owner app for your phone. Shown with sample data.</p>
      </div>
      <div className="monitor">
        <div className="screen3d">
          <i className="bar" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/shots/web-live.webp")} width={1420} height={898} alt="Owner website overview with a live map, a card for each person and the day’s visits, orders and payments" />
        </div>
        {PINGS.map((p, i) => <span key={p} className={`ping-chip c${i}`} aria-hidden="true">{p}</span>)}
      </div>
      <ul className="own">
        {PHONES.map(([id, title, alt]) => (
          <li key={id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/shots/own-${id}.webp`)} width={585} height={1266} alt={alt} />
            <p>{title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
