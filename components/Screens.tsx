"use client";

import { useRef } from "react";
import { Device, Screen } from "./Device";
import { gsap, useMotion } from "@/lib/motion";

// Pictures of our designs, all with invented data. None of this is a released product.
const FIELD = [
  ["start", "Start the day", "Start your day screen with location checks"],
  ["home", "See the next stop", "Home screen with two of five visits done"],
  ["travel", "Follow the route", "Google Maps directions to the next shop, in the Android test build"],
  ["visit", "Do the job", "Visit screen with photo, order, payment and report"],
  ["order", "Take an order", "New order screen with quantities"],
  ["payment", "Record money", "Payment screen with the amount and receipt number"],
  ["endday", "Close the day", "End of day summary"],
];

/** A stack of screens that opens into a fan on wide screens and deals itself out on phones. */
export function Screens() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    const mm = gsap.matchMedia(root);
    const cards = gsap.utils.toArray<HTMLElement>(".deck li");
    const mid = (cards.length - 1) / 2;

    mm.add("(min-width: 62rem)", () => {
      const step = () => Math.min(200, (window.innerWidth - 380) / 6);
      gsap.fromTo(cards, { x: 0, y: (i) => i * -4, rotation: 0, scale: 0.9 }, {
        x: (i) => (i - mid) * step(), y: (i) => (i - mid) ** 2 * 11, rotation: (i) => (i - mid) * 6, scale: 1, ease: "power1.inOut",
        scrollTrigger: { trigger: ".deck", start: "top 85%", end: "center 45%", scrub: 0.6, invalidateOnRefresh: true },
      });
    });

    mm.add("(max-width: 61.99rem)", () => {
      const deal = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 4rem", end: "+=1800", pin: true, scrub: 0.5 } });
      // the first screen is on top; each one is thrown to the side to show the next
      cards.slice(0, -1).forEach((c, i) => deal.to(c, { xPercent: i % 2 ? 170 : -170, y: -40, rotation: i % 2 ? 28 : -28, autoAlpha: 0, ease: "power1.in" }));
      gsap.set(cards, { zIndex: (i) => cards.length - i, rotation: (i) => (i % 3 - 1) * 2 });
    });
  });

  return (
    <section className="fan" ref={root} aria-labelledby="field-h">
      <div className="head">
        <span className="tag">Design preview</span>
        <h2 id="field-h">Every screen of the field app</h2>
        <p>For the person doing the visits. Scroll to open the set.</p>
      </div>
      <ul className="deck">
        {FIELD.map(([id, title, alt], i) => (
          <li key={id} tabIndex={0}>
            <div className="lift"><Device os={i % 2 ? "droid" : "ios"}><Screen shot={id} alt={alt} /></Device></div>
            <p>{title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
